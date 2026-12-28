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
cells = work = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 5, "five values")
    n, d, E, lr, m = int(row[0]), int(row[1]), int(row[2]), float(row[3]), int(row[4])
    need(1 <= n <= 2000 and 1 <= d <= 20 and 1 <= E <= 10 and 1 <= m <= 6 and 0.00001 <= lr <= 1, "a size or lr is out of range")
    cells += n * d
    work += n * E * m
    ints(m, 1, 3000)
    for _ in range(n):
        r = [float(x) for x in line().split()]
        need(len(r) == d + 1 and all(-10 <= x <= 10 for x in r[:-1]) and -100 <= r[-1] <= 100, "a row of X and its y")
    for _ in range(E):
        need(sorted(ints(n, 0, n - 1)) == list(range(n)), "an order holds every row once")
need(cells <= 40000 and work <= 40000, "the sums are at most 40000")

need(AT == len(DATA), "extra lines at the end")
