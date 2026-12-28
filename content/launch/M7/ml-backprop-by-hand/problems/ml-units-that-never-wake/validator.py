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


def reals(count, top):
    row = line().split()
    need(len(row) == count, "a row has the wrong length")
    for v in row:
        need(-top <= float(v) <= top, "a number is out of range")
        need(float(v) * 4 == int(float(v) * 4), "a number is not a multiple of 0.25")


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n, d, m = ints(3, 1, 1000)
    need(d <= 300 and m <= 300, "a size is out of range")
    total += n
    for rows, cols, top in ((n, d, 10), (d, m, 10), (1, m, 1000), (n, m, 10)):
        for _ in range(rows):
            reals(cols, top)
need(total <= 1000, "the sum of n is at most 1000")

need(AT == len(DATA), "extra lines at the end")
