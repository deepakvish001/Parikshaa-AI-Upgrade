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
sn = sq = 0
for _ in range(t):
    n, q = ints(2, 1, 150000)
    sn += n
    sq += q
    row = [float(v) for v in line().split()]
    need(len(row) == n and all(0 <= v <= 2000000 for v in row), "n readings from 0 to 2000000")
    need(max(row) - min(row) <= 100.000001, "the readings of a case lie within 100")
    a = ints(q, 0, n - 1)
    b = ints(q, 0, n - 1)
    need(all(i <= j for i, j in zip(a, b)), "a is at most b")
need(sn <= 150000 and sq <= 30000, "the sums of n and q are within their limits")

need(AT == len(DATA), "extra lines at the end")
