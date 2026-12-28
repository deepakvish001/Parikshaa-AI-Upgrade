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


def floats(count, lo, hi):
    row = [float(x) for x in line().split()]
    need(len(row) == count and all(lo <= x <= hi for x in row), "a row of numbers in range")
    return row


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n, u, m = ints(3, 1, 20000)
    need(u <= 6 and m <= 50, "at most 6 units and 50 items")
    total += n
    factor, usual = floats(u, 0.001, 1000), floats(m, 0.001, 1000)
    weight, unit, item = floats(n, 0.001, 100000), ints(n, -1, u - 1), ints(n, 0, m - 1)
    for w, i in zip(weight, item):
        far = [max(w * f / usual[i], usual[i] / (w * f)) for f in factor]
        low = min(far)
        need(all(x <= low * (1 + 1e-12) or x >= low * (1 + 1e-7) for x in far), "a tie must be clear")
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
