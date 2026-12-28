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
for _ in range(t):
    n, d, size, keep = ints(4, 0, 10000)
    need(1 <= n <= 5000 and 1 <= d <= 5 and size >= 1 and keep <= 1, "n, d, size and keep_last in range")
    total += n
    for _ in range(n):
        row = line().split()
        need(len(row) == d and all(-1000 <= float(v) <= 1000 for v in row), "d values from -1000 to 1000")
    row = line().split()
    need(len(row) == n and all(-1000 <= float(v) <= 1000 for v in row), "n targets from -1000 to 1000")
    need(sorted(ints(n, 0, n - 1)) == list(range(n)), "order holds every row number once")
need(total <= 5000, "the sum of n is at most 5000")

need(AT == len(DATA), "extra lines at the end")
