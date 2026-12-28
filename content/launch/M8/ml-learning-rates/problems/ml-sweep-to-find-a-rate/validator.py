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
    row = line().split()
    need(len(row) == 6, "six numbers")
    n, lo, hi, beta, factor, skip = int(row[0]), float(row[1]), float(row[2]), float(row[3]), float(row[4]), int(row[5])
    need(n >= 3 and 1e-8 <= lo and 2 * lo <= hi <= 100, "n, lo and hi")
    need(0 <= beta <= 0.99 and 1 < factor <= 100 and 1 <= skip <= 1000, "beta, factor and skip")
    total += n
    row = line().split()
    need(len(row) == n and all(0 <= float(v) <= 1000000 for v in row), "n losses")
need(total <= 100000, "the sum of n is at most 100000")

need(AT == len(DATA), "extra lines at the end")
