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


def table(rows, cols):
    for _ in range(rows):
        row = [float(v) for v in line().split()]
        need(len(row) == cols and all(abs(v) <= 10 and v * 2 == int(v * 2) for v in row), "a row of halves from -10 to 10")


for _ in range(t):
    n, d, h, m = ints(4, 1, 1500)
    need(d <= 60 and h <= 100 and m <= 5, "d at most 60, h at most 100, m at most 5")
    total += n
    table(n, d)
    table(n, m)
    table(d, h)
    table(1, h)
    table(h, m)
    table(1, m)
need(total <= 1500, "the sum of n is at most 1500")

need(AT == len(DATA), "extra lines at the end")
