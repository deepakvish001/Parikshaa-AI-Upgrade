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
total = 0


def table(rows, cols):
    for _ in range(rows):
        row = line().split()
        need(len(row) == cols and all(abs(float(v)) <= 1000 for v in row), "a row of numbers from -1000 to 1000")


for _ in range(t):
    row = line().split()
    need(len(row) == 7, "seven numbers begin a case")
    n, d, h, c, steps = (int(v) for v in row[:5])
    rate, lam = float(row[5]), float(row[6])
    need(1 <= n <= 1500 and 1 <= d <= 20 and 1 <= h <= 40 and 1 <= c <= 10 and 0 <= steps <= 200, "a size is out of range")
    need(0 < rate <= 1 and 0 <= lam <= 1, "rate or lam is out of range")
    total += n
    table(n, d)
    ints(n, 0, c - 1)
    table(d, h)
    table(1, h)
    table(h, c)
    table(1, c)
need(total <= 1500, "the sum of n is at most 1500")

need(AT == len(DATA), "extra lines at the end")
