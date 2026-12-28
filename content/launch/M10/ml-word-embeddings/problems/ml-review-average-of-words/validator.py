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


t = ints(1, 1, 60)[0]
sums = [0, 0, 0]
for _ in range(t):
    head = line().split()
    need(len(head) == 5, "V d n L a")
    V, d, n, L = [int(x) for x in head[:4]]
    need(1 <= V <= 5000 and 1 <= n <= 5000 and 1 <= d <= 50 and 1 <= L <= 50, "a size out of range")
    need(0.0001 <= float(head[4]) <= 1, "a out of range")
    sums = [sums[0] + V * d, sums[1] + n * L, sums[2] + n * d]
    for _ in range(V):
        row = [float(x) for x in line().split()]
        need(len(row) == d and all(-100 <= x <= 100 for x in row), "a row of E")
    row = [float(x) for x in line().split()]
    need(len(row) == V and all(0 <= x <= 1 for x in row), "V shares")
    row = [float(x) for x in line().split()]
    need(len(row) == d and all(-100 <= x <= 100 for x in row), "d numbers of q")
    ids = [ints(L, -1, V - 1) for _ in range(n)]
    for r in ids:
        m = ints(L, 0, 1)
        need(all(x == 0 for x, y in zip(r, m) if y == 0), "the id is 0 where the mask is 0")
need(max(sums) <= 50000, "the tables are too large")

need(AT == len(DATA), "extra lines at the end")
