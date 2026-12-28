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
ns = qs = 0
for _ in range(t):
    n, q = ints(2, 1, 30000)
    ns += n
    qs += q
    need(qs <= 8000 and ns <= 30000, "the sums of n and q are too large")
    row = line().split()
    need(len(row) == n and all(-1000000 <= float(x) <= 1000000 for x in row), "n places")
    ints(n, 0, 100)
    for _ in range(q):
        row = [float(x) for x in line().split()]
        need(len(row) == 4, "an offer has four numbers")
        c, lam, lo, hi = row
        need(-1000000 <= lo <= hi <= 1000000 and abs(c) <= 1000000 and abs(lam) <= 100000000, "an offer out of range")

need(AT == len(DATA), "extra lines at the end")
