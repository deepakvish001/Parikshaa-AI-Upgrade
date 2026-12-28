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


t = ints(1, 1, 40)[0]
size = places = 0
for _ in range(t):
    V, d, n, L = ints(4, 1, 8000)
    need(V <= 300 and d <= 20 and L <= 10, "a size out of range")
    size += V * d
    places += n * L
    for _ in range(2 * V):
        row = [float(x) for x in line().split()]
        need(len(row) == d and all(-50 <= x <= 50 for x in row), "a row of A or B")
    ids = [ints(L, 0, V - 1) for _ in range(n)]
    for r in ids:
        m = ints(L, 0, 1)
        need(all(x == 0 for x, q in zip(r, m) if q == 0), "the id is 0 where the mask is 0")
    ints(n, 0, V - 1)
need(size <= 6000 and places <= 40000, "too much data")

need(AT == len(DATA), "extra lines at the end")
