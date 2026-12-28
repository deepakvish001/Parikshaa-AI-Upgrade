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
    n, d, m = ints(3, 1, 10000)
    need(d <= 6 and n >= d + 1 and m <= 1000, "d up to 6, n at least d + 1, m up to 1000")
    total += (n + m) * (d + 1)
    for _ in range(n):
        row = [float(v) for v in line().split()]
        need(len(row) == d + 1 and all(0 <= v <= 100 for v in row[:-1]) and abs(row[-1]) <= 1000, "d clues and a rent")
    for _ in range(m):
        row = [float(v) for v in line().split()]
        need(len(row) == d and all(0 <= v <= 100 for v in row), "d clues")
need(total <= 100000, "the sum of (n + m)(d + 1) is at most 100000")

need(AT == len(DATA), "extra lines at the end")
