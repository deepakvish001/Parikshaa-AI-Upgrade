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
    n = ints(1, 1, 40000)[0]
    total += n
    par = ints(n, -1, n - 1)
    need(par[0] == -1 and all(0 <= par[i] < i for i in range(1, n)), "a parent comes earlier")
    kind = ints(n, 0, 3)
    weight = ints(n, 0, 100)
    pts = line().split()
    need(len(pts) == n and all(abs(float(x)) <= 1000 for x in pts), "n points from -1000 to 1000")
    inner = set(par[1:])
    need(all((kind[i] == 0) == (i not in inner) for i in range(n)), "kind 0 exactly at the ends")
    heavy = set(par[i] for i in range(1, n) if weight[i] > 0)
    need(all(i in heavy for i in range(n) if kind[i] == 3), "below the dice some weight is positive")
need(total <= 40000, "the sum of n is at most 40000")

need(AT == len(DATA), "extra lines at the end")
