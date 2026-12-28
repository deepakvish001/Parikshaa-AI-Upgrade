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
cellsum = dicesum = 0
for _ in range(t):
    V, n, L = ints(3, 1, 40000)
    need(V <= 150, "V is at most 150")
    cellsum += (V + 1) ** 2
    dicesum += n * L
    need(cellsum <= 40000 and dicesum <= 40000, "the sums are in their limits")
    for _ in range(V + 1):
        ints(V + 1, 0, 100000)
    for _ in range(n):
        row = [float(x) for x in line().split()]
        need(len(row) == L, "L dice in a row")
        need(all(0 <= u < 1 and u * 256 == int(u * 256) for u in row), "a die is a multiple of 1/256 below 1")

need(AT == len(DATA), "extra lines at the end")
