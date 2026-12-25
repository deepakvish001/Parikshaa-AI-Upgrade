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


n, m, q = ints(3, 1)
need(n <= 1000 and m <= 1000 and q <= 5000, "too large")
for _ in range(q):
    w = line().split()
    size = {"in": 2, "out": 2, "note": 3, "call": 2, "take": 2, "free": 1, "stale": 1}
    need(len(w) > 0 and w[0] in size and len(w) == size[w[0]], "bad command")
    v = [int(x) for x in w[1:]]
    if w[0] in ("in", "out"):
        need(1 <= v[0] <= n, "bad room")
    if w[0] in ("note", "call", "take"):
        need(1 <= v[0] <= m, "bad line")
    if w[0] == "note":
        need(1 <= v[1] <= n, "bad room")

need(AT == len(DATA), "extra lines at the end")
