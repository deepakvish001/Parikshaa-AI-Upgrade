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


def three(v):
    """A plain number with at most 3 decimals."""
    whole, _, part = v.removeprefix("-").partition(".")
    return whole.isdigit() and (part.isdigit() and len(part) <= 3 or v.removeprefix("-") == whole)


t = ints(1, 1, 60)[0]
total = 0


def floats(size, lo, hi):
    row = line().split()
    need(len(row) == size and all(three(v) and lo <= float(v) <= hi for v in row), "a row of numbers in range, at most 3 decimals")


for _ in range(t):
    head = line().split()
    need(len(head) == 5, "five numbers in the first line")
    n, d, k = int(head[0]), int(head[1]), int(head[2])
    need(1 <= n <= 2000 and 1 <= d <= 64 and 1 <= k <= 32, "the sizes")
    need(three(head[3]) and three(head[4]), "at most 3 decimals")
    need(-5 <= float(head[3]) <= 5 and 0 <= float(head[4]) <= 1, "fill and w")
    total += n * d
    for _ in range(n):
        floats(d, -5, 5)
    for _ in range(n):
        ints(d, 0, 1)
    for size in [k] * d + [k] + [d] * k + [d]:
        floats(size, -5, 5)
need(total <= 40000, "the sum of n * d is at most 40000")

need(AT == len(DATA), "extra lines at the end")
