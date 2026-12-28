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
numbers = shown = 0
for _ in range(t):
    m, n, d, heads = ints(4, 1, 64)
    need(m <= 50 and n <= 50 and heads <= d and d % heads == 0, "m, n, d or heads out of range")
    numbers += m * n * d
    shown += m * heads * n * n
    for _ in range(m * n):
        row = line().split()
        need(len(row) == d and all(-50 <= float(v) <= 50 for v in row), "d numbers from -50 to 50")
need(numbers <= 60000, "the sum of m n d is at most 60000")
need(shown <= 40000, "the sum of m heads n n is at most 40000")

need(AT == len(DATA), "extra lines at the end")
