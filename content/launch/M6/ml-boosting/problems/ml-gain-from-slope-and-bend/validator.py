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


def floats(count, lo, hi):
    row = [float(x) for x in line().split()]
    need(len(row) == count and all(lo <= x <= hi for x in row), "%d numbers from %s to %s" % (count, lo, hi))
    return row


for _ in range(t):
    n, d, lam, gamma, low = floats(5, 0, 5000)
    need(n == int(n) and d == int(d) and 1 <= n and 1 <= d <= 20, "n and d in their limits")
    need(lam <= 1000 and gamma <= 1000 and 0.01 <= low <= 1000, "lam, gamma and min_h in their limits")
    n, d = int(n), int(d)
    total += n * d
    floats(n, -100, 100)
    floats(n, 0.01, 100)
    for _ in range(n):
        floats(d, -10000, 10000)
need(total <= 100000, "the sum of n times d is at most 100000")

need(AT == len(DATA), "extra lines at the end")
