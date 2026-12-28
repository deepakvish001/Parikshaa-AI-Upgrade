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


def quarters(size):
    row = line().split()
    need(len(row) == size and all(-5 <= float(v) <= 5 and float(v) * 4 == int(float(v) * 4) for v in row), "numbers from -5 to 5 in steps of 0.25")


t = ints(1, 1, 60)[0]
first = second = 0
for _ in range(t):
    b, n, d, k = ints(4, 1, 2000)
    need(b <= 100 and d <= 100, "b and d are at most 100")
    first += b * n * d
    second += b * d * k
    for _ in range(b * n):
        ints(d, 0, 100)
    for _ in range(b * d + b):
        quarters(k)
need(first <= 80000 and second <= 80000, "the sums of b n d and b d k are at most 80000")

need(AT == len(DATA), "extra lines at the end")
