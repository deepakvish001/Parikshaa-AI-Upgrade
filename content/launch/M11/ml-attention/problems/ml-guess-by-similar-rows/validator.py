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


n, d, classes, m = ints(4, 1, 1500)
need(n >= 2 and 2 <= d <= 3 and 2 <= classes <= 4 and m <= 1000, "sizes")
for i in range(n + m):
    row = line().split()
    need(len(row) == (d + 1 if i < n else d), "the numbers of a row")
    need(all(0 <= float(x) <= 10000 for x in row[:d]), "a measurement from 0 to 10000")
    if i < n:
        need(row[d] in [str(c) for c in range(classes)], "a label below classes")

need(AT == len(DATA), "extra lines at the end")
