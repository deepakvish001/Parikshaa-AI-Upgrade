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
for _ in range(t):
    n, d, k = ints(3, 1, 2000)
    need(d <= 64 and k <= 64, "d and k are at most 64")
    total += n * d
    for size in [d] * (n + 1) + [k] * d + [d] * k:
        row = line().split()
        need(len(row) == size and all(three(v) and -10 <= float(v) <= 10 for v in row), "a row of numbers from -10 to 10, at most 3 decimals")
need(total <= 40000, "the sum of n * d is at most 40000")

need(AT == len(DATA), "extra lines at the end")
