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


def reals(count):
    row = [float(v) for v in line().split()]
    need(len(row) == count and all(-10 <= v <= 10 for v in row), "a row of numbers in range")


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    steps, skip, cycle = ints(3, 0, 200)
    need(steps >= 1 and cycle >= 1, "steps and cycle are at least 1")
    d, a, b, n, m = ints(5, 1, 2000)
    need(max(d, a, b) <= 20, "at most 20 columns and units")
    size = d * a + 2 * a + a * b + 2 * b + b + 1
    total += steps * size + (n + m) * d
    for _ in range(steps):
        reals(size)
    for _ in range(n + m):
        reals(d)
need(total <= 90000, "at most 90000 numbers")

need(AT == len(DATA), "extra lines at the end")
