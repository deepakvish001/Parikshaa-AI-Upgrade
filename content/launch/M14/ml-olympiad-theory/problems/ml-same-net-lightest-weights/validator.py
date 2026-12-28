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


def row(n):
    values = [float(x) for x in line().split()]
    need(len(values) == n, "a row of the wrong length")
    need(all(x == 0 or 0.999e-60 <= abs(x) <= 1.001e60 for x in values), "an entry out of range")


for _ in range(t):
    d, h, k = ints(3, 1, 1000)
    need(d <= 40 and k <= 40, "d and k are at most 40")
    total += h * (d + k + 1)
    ints(h, 1, 3)
    for _ in range(h):
        row(d)
    row(h)
    for _ in range(k):
        row(h)
need(total <= 60000, "too many entries in all")

need(AT == len(DATA), "extra lines at the end")
