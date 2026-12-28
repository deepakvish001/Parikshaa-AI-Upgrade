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


def prices(size):
    row = line().split()
    need(len(row) == size and all(0 <= float(v) <= 500 and float(v) * 2 == int(float(v) * 2) for v in row), "prices from 0 to 500 in steps of 0.5")


t = ints(1, 1, 60)[0]
packs = stalls = 0
for _ in range(t):
    n, k, r, c = ints(4, 1, 2000)
    packs += n * k
    stalls += r * c
    prices(n)
    ints(n, 0, 100)
    ints(k, 0, 100)
    for _ in range(r):
        prices(c)
    for _ in range(r):
        ints(c, 0, 100)
need(packs <= 50000 and stalls <= 50000, "the sums of n k and r c are at most 50000")

need(AT == len(DATA), "extra lines at the end")
