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


t = ints(1, 1, 5)[0]
total = 0
for _ in range(t):
    kiln, n, v, m = ints(4, 0, 1000)
    need(kiln <= 5 and 12 <= n <= 600 and 6 <= v <= 300 and m >= 1, "kiln, n, v or m out of range")
    total += n
    for i in range(n + v + m):
        row = line().split()
        need(len(row) == (3 if i < n + v else 2), "heat, water and, for known pots, a label")
        need(900 <= float(row[0]) <= 1200 and 3 <= float(row[1]) <= 27, "heat or water out of range")
        need(i >= n + v or row[2] in ("0", "1"), "a label is 0 or 1")
need(total <= 1500, "the sum of n is at most 1500")

need(AT == len(DATA), "extra lines at the end")
