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
    row = line().split()
    need(len(row) == 6, "six values at the start of a case")
    n, m, f, s = (int(x) for x in row[:4])
    need(n >= 1 and m >= 2 and 1 <= f <= 8 and s >= 1, "sizes")
    need(0 <= float(row[4]) <= 1 and 0 <= float(row[5]) <= 1, "rate or reg")
    sums = [sums[0] + n, sums[1] + m, sums[2] + s]
    for _ in range(n + m):
        r = line().split()
        need(len(r) == f and all(-30 <= float(x) <= 30 for x in r), "f numbers from -30 to 30")
    for _ in range(s):
        u, i, j = ints(3, 0, 500)
        need(u < n and i < m and j < m and i != j, "a lesson is out of range")
    for _ in range(n):
        ints(m, 0, 1)
need(sums[0] <= 300 and sums[1] <= 500 and sums[2] <= 20000, "the sums over all cases are too large")

need(AT == len(DATA), "extra lines at the end")
