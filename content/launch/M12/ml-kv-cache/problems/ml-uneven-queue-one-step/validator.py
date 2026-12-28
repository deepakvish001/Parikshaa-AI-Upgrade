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
    b, d, h, m = ints(4, 1, 200)
    need(d <= 16 and d % h == 0 and m <= 100, "sizes")
    for _ in range(m + 4 * d):
        row = line().split()
        need(len(row) == d and all(-10 <= float(x) <= 10 for x in row), "a row of d values from -10 to 10")
    for _ in range(b):
        row = [int(x) for x in line().split()]
        need(len(row) >= 3 and 1 <= row[0] <= 300 and 0 <= row[1] <= 100 and len(row) == 2 + row[0] + row[1], "p, g and p + g tokens")
        need(all(0 <= x < m for x in row[2:]), "tokens from 0 to m - 1")
        total += row[0] + row[1]
need(total <= 40000, "the sum of p + g is at most 40000")

need(AT == len(DATA), "extra lines at the end")
