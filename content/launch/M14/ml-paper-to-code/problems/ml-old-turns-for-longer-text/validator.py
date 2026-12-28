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


t = ints(1, 1, 50)[0]
for _ in range(t):
    row = line().split()
    need(len(row) == 8, "eight numbers")
    n, d, m, L, N = map(int, row[:5])
    base, alpha, beta = map(float, row[5:])
    need(1 <= n <= 400 and 2 <= d <= 64 and d % 2 == 0 and 1 <= m <= 8 and 1 <= L <= 200000 and 1 <= N <= 200000, "sizes in range")
    need(2 <= base <= 1000000 and 0 < alpha < beta <= 1000, "base, alpha and beta in range")
    pos = ints(n, 0, 199999)
    need(all(a < b for a, b in zip(pos, pos[1:])), "positions rise")
    for width in (d, d, m):
        for _ in range(n):
            row = [float(v) for v in line().split()]
            need(len(row) == width and all(abs(v) <= 50 for v in row), "%d numbers from -50 to 50" % width)

need(AT == len(DATA), "extra lines at the end")
