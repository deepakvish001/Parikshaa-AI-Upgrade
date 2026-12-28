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
    need(len(row) == 3, "d, s and R")
    d, s, R = int(row[0]), float(row[1]), float(row[2])
    need(1 <= d <= 20000 and 1e-6 <= s <= 1 and 0.001 <= R <= 1e6, "d, s or R is out of range")
    total += d
    h = [float(x) for x in line().split()]
    w = [float(x) for x in line().split()]
    need(len(h) == d and len(w) == d, "d values")
    need(all(-100 <= a <= 100 and (a == 0 or abs(s * a) >= 1e-12) and abs(s * a - 2) >= 1e-6 for a in h), "a curvature is out of range")
    need(all(abs(v) <= 1e6 and (v == 0 or abs(v) >= 1e-305) for v in w), "a start is out of range")
need(total <= 20000, "the sum of d is at most 20000")

need(AT == len(DATA), "extra lines at the end")
