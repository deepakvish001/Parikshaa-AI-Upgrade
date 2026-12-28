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


from math import comb

t = ints(1, 1, 60)[0]
ways = 0
for _ in range(t):
    n, a, b, d = ints(4, 1, 50)
    need(n <= 10, "n is at most 10")
    ways += comb(2 * n, n)
    for _ in range(2 * n + a + b):
        row = [float(x) for x in line().split()]
        need(len(row) == d and all(abs(x) <= 100 for x in row), "d values from -100 to 100")
need(ways <= 400000, "at most 400000 ways in all")

need(AT == len(DATA), "extra lines at the end")
