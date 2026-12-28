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
    need(len(row) == 6, "a case starts with six numbers")
    n, v, shop, least, k = [int(x) for x in row[:5]]
    need(1 <= n <= 100 and 1 <= v <= 5000 and 0 <= shop < n, "sizes and the shop number")
    need(0 <= least <= 300 and 1 <= k <= 5000 and 0.25 <= float(row[5]) <= 10, "least, k and s")
    total += n * v
    for _ in range(n):
        ints(v, 0, 300)
need(total <= 100000, "the sum of n times V is at most 100000")

need(AT == len(DATA), "extra lines at the end")
