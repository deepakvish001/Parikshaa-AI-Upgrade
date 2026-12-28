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
    n, d, heads = ints(3, 1, 1000)
    need(d <= 32 and heads <= d and d % heads == 0, "d is at most 32 and heads divides d")
    total += n
    for _ in range(n + 4 * d):
        row = line().split()
        need(len(row) == d and all(abs(float(z)) <= 10 for z in row), "a row of d numbers from -10 to 10")
need(total <= 1000, "the sum of n is at most 1000")

need(AT == len(DATA), "extra lines at the end")
