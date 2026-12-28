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


def table(rows, columns):
    global total
    total += rows * columns
    for _ in range(rows):
        row = line().split()
        need(len(row) == columns and all(-10 <= float(x) <= 10 for x in row), "a row of numbers from -10 to 10")


for _ in range(t):
    d, L, n = ints(3, 1, 1000)
    need(d <= 64 and L <= 12, "d at most 64, L at most 12")
    for _ in range(L):
        k = ints(1, 1, 64)[0]
        table(d, d)
        table(1, d)
        table(k, d)
        table(d, k)
    table(n, d)
    need(total <= 100000, "at most 100000 numbers")

need(AT == len(DATA), "extra lines at the end")
