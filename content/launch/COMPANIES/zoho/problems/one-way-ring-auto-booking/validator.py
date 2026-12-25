import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


s, k, w, q = line().split()
s, k, w, q = int(s), int(k), int(w), int(q)
need(2 <= s <= 10**6 and 1 <= k <= 100 and 0 <= w <= 10**6 and 1 <= q <= 2 * 10**4, "bad header")
ints(k, 1, s)
last = 0
for _ in range(q):
    p = line().split()
    need(p and p[0] in ("BOOK", "WHERE", "EARN"), "bad command")
    v = [int(x) for x in p[1:]]
    need(len(v) == {"BOOK": 3, "WHERE": 2, "EARN": 1}[p[0]], "bad arguments")
    if p[0] != "EARN":
        need(last <= v[0] <= 10**9, "bad time")
        last = v[0]
        v = v[1:]
    need(all(0 <= x <= 10**7 for x in v), "out of range")

need(AT == len(DATA), "extra lines at the end")
