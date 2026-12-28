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


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    r, d, n, bits, percent = ints(5, 1, 256)
    need(r <= 96 and d <= 192 and 2 <= bits <= 8 and percent <= 20, "a size is out of range")
    total += (r + n) * d
    for _ in range(r):
        row = line().split()
        need(len(row) == d and all(-10 <= float(v) <= 10 for v in row), "d weights from -10 to 10")
    for _ in range(n):
        ints(d, -99, 99)
need(total <= 100000, "the input is too large")

need(AT == len(DATA), "extra lines at the end")
