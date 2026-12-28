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
total = many = 0
for _ in range(t):
    n, d, m = ints(3, 1, 10000)
    need(n <= 1000 and d <= 60, "n or d is too large")
    total += n * d
    many += m
    for _ in range(n):
        row = line().split()
        need(len(row) == d and all(-10 <= float(v) <= 10 for v in row), "d numbers from -10 to 10")
    row = line().split()
    need(len(row) == n and all(-50 <= float(v) <= 50 for v in row), "n numbers from -50 to 50")
    row = line().split()
    need(len(row) == m and all(1 <= float(v) <= 1000000 for v in row), "m penalties from 1 to 1000000")
need(total <= 60000 and many <= 10000, "the sums are too large")

need(AT == len(DATA), "extra lines at the end")
