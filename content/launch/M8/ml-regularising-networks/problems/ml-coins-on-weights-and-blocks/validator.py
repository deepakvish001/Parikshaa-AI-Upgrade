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


def reals(count, lo, hi):
    row = [float(v) for v in line().split()]
    need(len(row) == count and all(lo <= v <= hi for v in row), "a row of numbers in range")
    return row


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n, d, blocks = ints(3, 1, 400)
    need(d <= 40 and blocks <= 12, "sizes are in range")
    total += n * d + blocks * (2 * d * d + d + n)
    mode, last, wire = line().split()
    need(mode in ("train", "test") and 0.2 <= float(last) <= 1 and 0.3 <= float(wire) <= 1, "mode and chances")
    for _ in range(n):
        reals(d, -5, 5)
    for l in range(1, blocks + 1):
        for _ in range(d + 1):
            reals(d, -5, 5)
        p = 1 - l / blocks * (1 - float(last))
        need(all(abs(v - p) > 0.000001 for v in reals(n, 0, 0.999999)), "no draw sits on the chance")
        for _ in range(d):
            reals(d, 0, 0.999999)
need(total <= 80000, "at most 80000 numbers")

need(AT == len(DATA), "extra lines at the end")
