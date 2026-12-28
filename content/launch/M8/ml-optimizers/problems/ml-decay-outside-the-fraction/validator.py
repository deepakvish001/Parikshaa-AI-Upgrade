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
size = work = 0
for _ in range(t):
    d, R, rep = ints(3, 1, 2500)
    need(d <= 2000 and R <= 50 and R * rep <= 2500, "the shapes are in range")
    size += d * R
    work += d * R * rep
    lr, b1, b2, eps, lam = [float(x) for x in line().split()]
    need(0 < lr <= 1 and 0 <= b1 <= 0.99 and 0.5 <= b2 <= 0.9999, "lr, beta1 and beta2 are in range")
    need(0.0001 <= eps <= 1 and 0 <= lam <= 1, "eps and lam are in range")
    for _ in range(R + 1):
        row = line().split()
        need(len(row) == d and all(-1000 <= float(x) <= 1000 for x in row), "d numbers from -1000 to 1000")
need(size <= 50000 and work <= 15000000, "the sums over all cases are in range")

need(AT == len(DATA), "extra lines at the end")
