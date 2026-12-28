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
    m, k = ints(2, 1, 2000)
    need(k <= 50, "k is at most 50")
    total += m * k
    share = [float(x) for x in line().split()]
    need(len(share) == m and all(0 <= x <= 1 for x in share) and abs(sum(share) - 1) < 1e-6, "m shares that add up to 1")
    for i in range(2 * m):
        row = [float(x) for x in line().split()]
        need(len(row) == k and all(abs(x) <= (4 if i < m else 20) for x in row), "k numbers in range")
need(total <= 60000, "the sum of m times k is at most 60000")

need(AT == len(DATA), "extra lines at the end")
