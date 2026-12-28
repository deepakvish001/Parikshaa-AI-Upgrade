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
for _ in range(t):
    head = line().split()
    need(len(head) == 7, "n m d D kind gamma lam")
    n, m, d, D = [int(x) for x in head[:4]]
    need(1 <= n <= 20000 and 1 <= m <= 1000 and 1 <= d <= 4 and 1 <= D <= 100, "a size is out of range")
    need(head[4] in ("square", "city", "peak"), "kind is one of the three words")
    need(0.05 <= float(head[5]) <= 5 and 0.01 <= float(head[6]) <= 100, "gamma or lam is out of range")
    for i in range(n):
        row = [float(x) for x in line().split()]
        need(len(row) == d + 1 and all(-10 <= x <= 10 for x in row[:d]) and -100 <= row[d] <= 100, "a known row")
    for i in range(m):
        row = [float(x) for x in line().split()]
        need(len(row) == d and all(-10 <= x <= 10 for x in row), "a new row")
    for i in range(D):
        row = [float(x) for x in line().split()]
        need(len(row) == d and all(0.001 <= x <= 0.999 for x in row), "a row of U")

need(AT == len(DATA), "extra lines at the end")
