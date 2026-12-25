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


(t,) = ints(1, 1, 1000)
cells = drops = 0
for _ in range(t):
    h, w, k, nd = ints(4, 1, 1000000)
    need(h <= 200 and w <= 200 and k <= 5000, "size")
    cells += h * w
    drops += k
    ints(k, -1000, 1000)
    ints(k, -1000, 1000)
    ints(k, 1, 1000)
need(cells <= 20000 and drops <= 20000, "the sum is too large")

need(AT == len(DATA), "extra lines at the end")
