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
all_n = all_m = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 4, "four values in the first line of a case")
    n, m, alive = int(row[0]), int(row[1]), int(row[2])
    need(1 <= n <= 15000 and 1 <= m <= 15000 and 0 <= alive <= 10 ** 9 and -10000 <= float(row[3]) <= 10000, "first line out of range")
    all_n += n
    all_m += m
    for _ in range(n):
        d, at, lag, v = line().split()
        need(1 <= int(d) <= 100000 and 0 <= int(at) <= 10 ** 9 and 0 <= int(lag) <= 10 ** 9 and -10000 <= float(v) <= 10000, "record out of range")
    for _ in range(m):
        d, q = ints(2, 0, 10 ** 9)
        need(1 <= d <= 100000, "driver from 1 to 100000")
need(all_n <= 15000 and all_m <= 15000, "the sums of n and m are at most 15000")

need(AT == len(DATA), "extra lines at the end")
