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
    n, k, d = ints(3, 1, 10000)
    need(k <= 500 and d <= 32, "k is at most 500 and d at most 32")
    total += n
    for _ in range(k):
        row = [float(x) for x in line().split()]
        need(len(row) == d and all(-100 <= x <= 100 for x in row), "d weights from -100 to 100")
    for _ in range(n):
        row = line().split()
        need(len(row) == d + 2, "d numbers, the snack and the points")
        need(all(-10 <= float(x) <= 10 for x in row[:d]), "numbers seen from -10 to 10")
        need(0 <= int(row[d]) < k and -50 <= float(row[d + 1]) <= 50, "snack or points out of range")
need(total <= 10000, "the sum of n is at most 10000")

need(AT == len(DATA), "extra lines at the end")
