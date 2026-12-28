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
codes = pixels = 0
for _ in range(t):
    S, n, k, d = ints(4, 1, 1000)
    need(S <= 500 and k <= 32 and d <= 32, "the sizes")
    codes += S * n * k
    pixels += n * d
    for count, size, lo, hi in ((n, k, -5, 5), (n, k, -40, 4), (S * n, k, -5, 5), (k, d, -5, 5), (n, d, -5, 5)):
        for _ in range(count):
            row = line().split()
            need(len(row) == size and all(three(v) and lo <= float(v) <= hi for v in row), "a row of numbers in range, at most 3 decimals")
need(codes <= 20000 and pixels <= 20000, "the sums of the sizes")

need(AT == len(DATA), "extra lines at the end")
