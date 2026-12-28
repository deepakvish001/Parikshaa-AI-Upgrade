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
        row = line().split()
        need(len(row) == cols and all(abs(float(v)) <= 100 for v in row), "a row of numbers from -100 to 100")


for _ in range(t):
    n, d, m, r, W = ints(5, 1, 3000)
    need(d <= 32 and m <= 32 and r <= 8 and W <= 500, "a size is too large")
    total += n
    table(n, d)
    table(d, m)
    table(d, m)
    table(d, r)
    table(1, W)
need(total <= 3000, "the sum of n is at most 3000")

need(AT == len(DATA), "extra lines at the end")
