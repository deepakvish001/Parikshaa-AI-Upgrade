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
sm = sq = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 6, "six numbers")
    m, q, span = int(row[0]), int(row[1]), int(row[5])
    need(m >= 1 and q >= 1 and 1 <= span <= 10 ** 9, "sizes and span")
    need(0.001 <= float(row[2]) <= 10, "base")
    need(all(0.1 <= float(x) <= 0.9999 for x in row[3:5]), "factor and keep")
    sm += m
    sq += q
    ints(m, 0, 10 ** 9)
    ints(q, 0, 10 ** 9)
need(sm <= 20000 and sq <= 20000, "the sums of m and q are at most 20000")

need(AT == len(DATA), "extra lines at the end")
