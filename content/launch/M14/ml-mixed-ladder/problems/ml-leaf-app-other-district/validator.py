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
    n, k, q, rounds = ints(4, 0, 10000)
    need(n >= 1 and 2 <= k <= 8 and 1 <= q <= 6 and rounds <= 200, "a size is out of range")
    total += n * k
    old = [float(x) for x in line().split()]
    need(len(old) == k and min(old) >= 0.01 and abs(sum(old) - 1) < 1e-9, "k old rates that add up to 1")
    for _ in range(q):
        ints(k, 0, 1000)
    for _ in range(n):
        row = [float(x) for x in line().split()]
        need(len(row) == k and all(0 <= x <= 1 for x in row) and abs(sum(row) - 1) <= 0.001 + 1e-9, "k chances that add up to 1")
need(total <= 60000, "the sum of n k is at most 60000")

need(AT == len(DATA), "extra lines at the end")
