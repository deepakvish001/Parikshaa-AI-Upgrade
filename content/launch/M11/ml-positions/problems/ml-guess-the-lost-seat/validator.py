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


t = ints(1, 1, 50)[0]
pairs = size = 0
for _ in range(t):
    n, d, P, base = ints(4, 1, 100000)
    need(n <= 2000 and 2 <= d <= 32 and d % 2 == 0 and P <= 20000 and base >= 2, "sizes in range")
    pairs += n * P
    size += n * d
    for _ in range(n):
        row = line().split()
        need(len(row) == 2 * d and all(-100 <= float(x) <= 100 for x in row), "2d numbers from -100 to 100")
need(pairs <= 4000000, "the sum of n P is at most 4000000")
need(size <= 32000, "the sum of n d is at most 32000")

need(AT == len(DATA), "extra lines at the end")
