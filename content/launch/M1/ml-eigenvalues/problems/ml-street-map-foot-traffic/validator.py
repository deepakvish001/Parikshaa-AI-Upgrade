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
corners, streets = 0, 0
for _ in range(t):
    row = line().split()
    need(len(row) == 4, "n, m, stay and walkers")
    n, m, stay, walkers = int(row[0]), int(row[1]), float(row[2]), int(row[3])
    need(1 <= n <= 10000 and 0 <= m <= 50000 and 0 <= stay <= 0.95 and 1 <= walkers <= 1000000, "a number out of range")
    corners += n
    streets += m
    need(sum(ints(n, 0, 100)) > 0, "the bus stops somewhere")
    for _ in range(m):
        a, b, w = ints(3, 0, 10000)
        need(a < n and b < n and 1 <= w <= 100, "a street joins two corners and has a width from 1 to 100")
need(corners <= 10000 and streets <= 50000, "a sum is too large")

need(AT == len(DATA), "extra lines at the end")
