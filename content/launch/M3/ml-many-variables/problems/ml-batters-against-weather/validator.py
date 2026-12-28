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
    n, p, q = ints(3, 1, 20000)
    need(n >= 2 and p <= 60 and q <= 60, "n, p or q is out of range")
    total += n * (p + q)
    need(total <= 60000, "the sum of n * (p + q) is at most 60000")
    for wide in (p, q):
        rows = []
        for _ in range(n):
            row = [float(x) for x in line().split()]
            need(len(row) == wide and all(-10000 <= x <= 10000 for x in row), "values within 10000")
            rows.append(row)
        for c in zip(*rows):
            need(max(c) == min(c) or max(c) - min(c) >= 0.000999, "a column spreads by at least 0.001")

need(AT == len(DATA), "extra lines at the end")
