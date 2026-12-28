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


from fractions import Fraction

t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n, d = ints(2, 1, 12000)
    need(n >= 2 and d <= 4, "n from 2, d up to 4")
    total += n
    basis = []
    for _ in range(n):
        row = line().split()
        need(len(row) == d + 1, "d features and a rent")
        x, y = [int(v) for v in row[:-1]], float(row[-1])
        need(all(-1000 <= v <= 1000 for v in x) and 0 <= y <= 1000, "a value is out of range")
        if len(basis) < d + 1:
            r = [Fraction(v) for v in [1] + x]
            for p, q in basis:
                k = r[p]
                r = [a - k * c for a, c in zip(r, q)]
            p = next((i for i, v in enumerate(r) if v != 0), None)
            if p is not None:
                basis.append((p, [v / r[p] for v in r]))
    need(len(basis) == d + 1, "the rows must decide the line")
need(total <= 12000, "the sum of n is at most 12000")

need(AT == len(DATA), "extra lines at the end")
