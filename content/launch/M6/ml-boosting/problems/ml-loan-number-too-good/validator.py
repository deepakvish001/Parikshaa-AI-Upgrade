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
    row = line().split()
    need(len(row) == 4, "n, q, prior and a")
    n, q, p, a = int(row[0]), int(row[1]), float(row[2]), float(row[3])
    need(1 <= n <= 40000 and 1 <= q <= 40000, "n and q from 1 to 40000")
    need(0 <= p <= 1 and 1 <= a <= 100, "prior from 0 to 1, a from 1 to 100")
    sn += n
    sq += q
    ints(n, 0, 99999)
    ints(n, 1, 1000000)
    ints(n, 0, 1)
    ints(q, 0, 99999)
need(sn <= 40000 and sq <= 40000, "the sums of n and q are at most 40000")

need(AT == len(DATA), "extra lines at the end")
