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
total = square = 0
for _ in range(t):
    n, d, ddof = ints(3, 0, 20000)
    need(n >= 1 and 1 <= d <= 100 and ddof <= 1, "n, d or ddof is out of range")
    total += n * d
    square += d * d
    need(total <= 60000 and square <= 20000, "the cases are too large together")
    rows = []
    for _ in range(n):
        row = [float(x) for x in line().split()]
        need(len(row) == d and all(-1000000 <= x <= 1000000 for x in row), "d readings within a million")
        rows.append(row)
    need(all(max(c) - min(c) <= 1000 for c in zip(*rows)), "a column spreads over at most 1000")

need(AT == len(DATA), "extra lines at the end")
