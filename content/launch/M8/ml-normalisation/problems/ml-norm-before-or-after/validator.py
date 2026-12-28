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
cells_x = cells_w = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 5, "n d h L eps")
    n, d, h, layers = (int(v) for v in head[:4])
    need(1 <= n <= 2000 and 1 <= d <= 64 and 1 <= h <= 64 and 1 <= layers <= 12, "a size out of range")
    need(0.000001 <= float(head[4]) <= 0.01, "eps from 0.000001 to 0.01")
    cells_x += n * d
    cells_w += layers * d * h
    for _ in range(n):
        row = [float(v) for v in line().split()]
        need(len(row) == d and all(abs(v) <= 100 for v in row), "d numbers from -100 to 100")
    for _ in range(layers):
        for rows, cols in ((d, h), (h, d)):
            for _ in range(rows):
                row = [float(v) for v in line().split()]
                need(len(row) == cols and all(abs(v) <= 10 for v in row), "a row of weights")
need(cells_x <= 80000 and cells_w <= 30000, "the sums are too large")

need(AT == len(DATA), "extra lines at the end")
