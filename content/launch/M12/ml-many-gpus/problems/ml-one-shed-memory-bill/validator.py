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
    L, d, f, V, T, cap, m = ints(7, 1, 1000000000000)
    need(L <= 200 and d <= 20000 and f <= 80000 and V <= 500000 and T <= 100000, "the model is out of range")
    need(m <= 20000, "m is at most 20000")
    total += m
    for _ in range(m):
        k, g, z = ints(3, 0, 1024)
        need(1 <= k <= 64 and g >= 1 and z <= 3, "a plan is out of range")
        need(d % k == 0 and f % k == 0, "k divides d and f")
need(total <= 20000, "the sum of m is at most 20000")

need(AT == len(DATA), "extra lines at the end")
