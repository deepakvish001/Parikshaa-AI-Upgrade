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


def row(size):
    r = line().split()
    need(len(r) == size and all(-5 <= float(v) <= 5 for v in r), "a row of the right length with numbers from -5 to 5")


for _ in range(t):
    n, d, f, o, k = ints(5, 1, 300)
    need(d <= 60 and o <= 60 and k <= 16, "d, o or k is too large")
    total += n * d + d * f + f * o + n * o
    need(sum(ints(k, 0, 300)) == f, "the cuts add up to f")
    row(f)
    row(o)
    for _ in range(n):
        row(d)
    for _ in range(d):
        row(f)
    for _ in range(f):
        row(o)
need(total <= 80000, "the tables are too large together")

need(AT == len(DATA), "extra lines at the end")
