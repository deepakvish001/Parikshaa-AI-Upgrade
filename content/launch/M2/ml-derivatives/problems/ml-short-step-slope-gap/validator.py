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
    row = line().split()
    need(len(row) == 6, "a, b, c, d, x and m")
    need(all(-20 <= float(v) <= 20 for v in row[:4]), "a, b, c, d from -20 to 20")
    need(-10 <= float(row[4]) <= 10, "x from -10 to 10")
    m = int(row[5])
    need(1 <= m <= 20000, "m from 1 to 20000")
    total += m
    row = line().split()
    need(len(row) == m and all(0.001 <= float(v) <= 5 for v in row), "m steps from 0.001 to 5")
need(total <= 20000, "the sum of m is at most 20000")

need(AT == len(DATA), "extra lines at the end")
