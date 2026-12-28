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
    n, b = ints(2, 1, 80000)
    need(2 <= b <= 8, "b from 2 to 8")
    total += n
    row = line().split()
    need(len(row) == n, "n values")
    v = [round(float(a) * 1000) for a in row]
    need(all(abs(a) <= 100000 and abs(float(c) * 1000 - a) < 1e-6 for a, c in zip(v, row)), "values from -100 to 100 with 3 decimals")
    lo = min(0, min(v))
    width = max(0, max(v)) - lo
    if width:
        need((2 * (2 ** b - 1) * -lo) % (2 * width) != width, "the zero point is not an exact half")
need(total <= 80000, "the sum of n is at most 80000")

need(AT == len(DATA), "extra lines at the end")
