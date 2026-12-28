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
    m, n, big = ints(3, 1, 1000000)
    need(m <= 2000 and 2 <= n <= 200, "m or n is out of its limits")
    total += m * n
    sizes = ints(n, 1, 1000000)
    for _ in range(m):
        row = [float(x) for x in line().split()]
        need(len(row) == n and all(x == 0 or 0.1 <= x <= 20 for x in row), "n losses, each 0 or from 0.1 to 20")
        left = [s for s, y in zip(sizes, row) if y > 0]
        need(len(left) >= 2 and max(left) >= 4 * min(left), "the sizes left must differ by 4 times")
need(total <= 100000, "the sum of m n is at most 100000")

need(AT == len(DATA), "extra lines at the end")
