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


def nums(count, lo, hi):
    row = line().split()
    need(len(row) == count and all(lo <= float(x) <= hi for x in row), "a row of numbers in range")


for _ in range(t):
    n, m, d = ints(3, 1, 2000)
    need(m <= 300 and d <= 16, "sizes in range")
    total += (n + m) * d
    for _ in range(d + 2):
        nums(d, -100, 100)
    ints(m, 1, 1000)
    for _ in range(m):
        nums(d, -100, 100)
    ints(n, 0, m - 1)
    nums(n, 0, 0.99)
    for _ in range(n):
        nums(d, -100, 100)
need(total <= 25000, "the sum of (n + m) * d is at most 25000")

need(AT == len(DATA), "extra lines at the end")
