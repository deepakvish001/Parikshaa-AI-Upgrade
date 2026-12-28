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


def rows(count, cols, lo, hi):
    got = []
    for _ in range(count):
        r = [float(x) for x in line().split()]
        need(len(r) == cols and all(lo <= x <= hi for x in r), "a row of numbers in range")
        got.append(r)
    return got


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    n, d, N = ints(3, 1, 2000)
    need(d <= 50 and N <= 32, "d at most 50, N at most 32")
    total += n * d
    rows(n, d, -10, 10)
    rows(d, d, -10, 10)
    rows(1, d, -10, 10)
    rows(N, d, -10, 10)
    rows(N, d, -10, 10)
    rows(d, N, 0, 50)
    rows(1, d, -10, 10)
need(total <= 50000, "the sum of n * d is at most 50000")

need(AT == len(DATA), "extra lines at the end")
