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


t = ints(1, 1, 40)[0]
rows = steps = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 9, "nine settings")
    n, d, batch = [int(v) for v in head[:3]]
    rate, push = float(head[3]), float(head[4])
    warm, dice, total, k = [int(v) for v in head[5:]]
    need(1 <= n <= 500 and 1 <= d <= 5 and 1 <= batch <= 500, "a size is out of range")
    need(0.001 <= rate <= 0.1 and 0 <= push <= 0.9 and 1 <= warm <= 1000, "rate, push or warm out of range")
    need(1 <= dice <= 2147483646 and total >= 1 and 0 <= k <= 50, "dice, total or k out of range")
    rows += n
    steps += total
    row = line().split()
    need(len(row) == d and all(-9 <= float(v) <= 9 for v in row), "d starting weights")
    before = -1
    for _ in range(k):
        save, crash = ints(2, 0, total)
        need(before < save <= crash, "save rises and is not after crash")
        before = save
    for _ in range(n):
        row = [float(v) for v in line().split()]
        need(len(row) == d + 1 and all(-1 <= v <= 1 for v in row[:-1]) and -9 <= row[-1] <= 9, "a row and its y")
need(rows <= 5000 and steps <= 5000, "the sums are too large")

need(AT == len(DATA), "extra lines at the end")
