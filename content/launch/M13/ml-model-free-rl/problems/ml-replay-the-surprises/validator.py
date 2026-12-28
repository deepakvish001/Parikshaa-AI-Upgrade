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
total = work = 0


def floats(count, lo, hi):
    row = [float(x) for x in line().split()]
    need(len(row) == count and all(lo <= x <= hi for x in row), "a row of numbers")
    return row


for _ in range(t):
    n, k, R = ints(3, 1, 50000)
    need(k <= 64 and R <= 500, "k or R is too large")
    total += n
    work += k * R
    alpha, beta, eps = floats(3, 0, 1)
    need(eps >= 0.0001, "eps is too small")
    floats(n, -100, 100)
    for _ in range(R):
        need(max(floats(k, 0, 1)) < 1, "u is below 1")
    for _ in range(R):
        floats(k, -100, 100)
need(total <= 50000 and work <= 20000, "too many numbers")

need(AT == len(DATA), "extra lines at the end")
