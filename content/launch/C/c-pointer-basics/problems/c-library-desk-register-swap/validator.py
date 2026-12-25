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


m, q = ints(2, 1)
need(m <= 100000 and q <= 150000, "m or q is too large")
ints(m, 0, 9)
ints(m, 0, 9)
for _ in range(q):
    p = [int(t) for t in line().split()]
    need(p and p[0] in (1, 2, 3) and len(p) == {1: 1, 2: 3, 3: 2}[p[0]], "bad command")
    if len(p) > 1:
        need(-10**9 <= p[1] <= 10**9, "bad page")
    if len(p) > 2:
        need(-1000 <= p[2] <= 1000, "bad amount")

need(AT == len(DATA), "extra lines at the end")
