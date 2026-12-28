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
sums = [0, 0, 0]
for _ in range(t):
    row = line().split()
    need(len(row) == 7, "seven values at the start of a case")
    people, tools, f, m = (int(x) for x in row[:4])
    need(1 <= people and 1 <= tools and 1 <= f <= 6 and m >= 1, "sizes")
    need(0 <= float(row[4]) <= 40 and 0.1 <= float(row[5]) <= 100 and 1 <= int(row[6]) <= 3, "alpha, lam or sweeps")
    sums = [sums[0] + people, sums[1] + tools, sums[2] + m]
    seen = set()
    for _ in range(m):
        u, i, r = ints(3, 0, 3000)
        need(u < people and i < tools and 1 <= r <= 50, "a loan is out of range")
        seen.add((u, i))
    need(len(seen) == m, "a pair is given once")
    for _ in range(tools):
        q = line().split()
        need(len(q) == f and all(-2 <= float(x) <= 2 for x in q), "f starting numbers from -2 to 2")
need(sums[0] <= 3000 and sums[1] <= 2000 and sums[2] <= 30000, "the sums over all cases are too large")

need(AT == len(DATA), "extra lines at the end")
