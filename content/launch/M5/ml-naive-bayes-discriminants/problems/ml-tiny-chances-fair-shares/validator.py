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
    K, F = ints(2, 1, 20000)
    need(K <= 8, "at most 8 classes")
    total += K * F
    pri = [float(x) for x in line().split()]
    need(len(pri) == K and all(0 <= p <= 1 for p in pri) and abs(sum(pri) - 1) < 1e-9, "K priors that add to 1")
    for _ in range(K):
        row = [float(x) for x in line().split()]
        need(len(row) == F and all(x == 0 or 1e-300 <= x <= 1 for x in row), "F chances, 0 or from 1e-300 to 1")
need(total <= 80000, "K times F adds to at most 80000")

need(AT == len(DATA), "extra lines at the end")
