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
    n, p, m = ints(3, 1, 1500)
    need(p <= 60 and m <= 100, "p and m")
    total += n * p
    for _ in range(n):
        row = [float(v) for v in line().split()]
        need(len(row) == p + 1 and all(abs(v) <= 5 for v in row[:p]) and abs(row[p]) <= 20, "a trip")
    row = [float(v) for v in line().split()]
    need(len(row) == m and all(0.1 <= v <= 1000 for v in row), "penalties")
need(total <= 80000, "the sum of n * p is at most 80000")

need(AT == len(DATA), "extra lines at the end")
