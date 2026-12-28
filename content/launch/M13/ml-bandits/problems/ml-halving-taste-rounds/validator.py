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
cells = 0
for _ in range(t):
    k, c, budget, horizon = ints(4, 1, 1000000)
    need(k <= 256, "at most 256 recipes")
    cells += k * c
    sizes = [k]
    while sizes[-1] > 1:
        sizes.append((sizes[-1] + 1) // 2)
    rounds = len(sizes) - 1
    need(k * rounds <= budget <= horizon, "k * L <= budget <= horizon")
    need(sum(budget // (s * rounds) for s in sizes[:-1]) <= c, "the table needs more columns")
    for _ in range(k):
        ints(c, 0, 100)
    row = line().split()
    need(len(row) == k and all(0 <= float(x) <= 100 for x in row), "k means from 0 to 100")
need(cells <= 100000, "the sum of k * c is at most 100000")

need(AT == len(DATA), "extra lines at the end")
