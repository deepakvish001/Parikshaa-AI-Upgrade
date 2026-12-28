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


def table(count, size, lo, hi):
    for _ in range(count):
        row = line().split()
        need(len(row) == size and all(lo <= float(v) <= hi for v in row), "a row has a wrong length or a number out of range")


for _ in range(t):
    R, n, d, k, b = ints(5, 1, 2000)
    need(R <= 20 and d <= 100 and k <= 100 and b <= 50, "a size is out of range")
    total += R * n * (d + k)
    table(n, d, 0, 1)
    for _ in range(R):
        table(n, d, -1000, 1000)
        table(n, k, -20, 20)
        table(n, k, -30, 10)
    table(1, b, 0, 100)
need(total <= 60000, "the sum of R * n * (d + k) is at most 60000")

need(AT == len(DATA), "extra lines at the end")
