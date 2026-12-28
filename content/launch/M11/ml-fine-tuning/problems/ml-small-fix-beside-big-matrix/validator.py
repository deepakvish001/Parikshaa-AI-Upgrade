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
big = work = 0


def table(rows, columns, most, whole):
    for _ in range(rows):
        if whole:
            ints(columns, -most, most)
        else:
            row = line().split()
            need(len(row) == columns and all(-most <= float(x) <= most for x in row), "a row of numbers in the limits")


for _ in range(t):
    o, i, r, n, alpha = ints(5, 1, 300)
    need(r <= 16 and alpha <= 64, "r at most 16, alpha at most 64")
    big += o * i
    work += n * (o + i)
    need(big <= 20000 and work <= 40000, "the sums of the sizes stay in the limits")
    table(o, i, 10, False)
    table(r, i, 5, True)
    table(o, r, 5, True)
    table(n, i, 10, False)

need(AT == len(DATA), "extra lines at the end")
