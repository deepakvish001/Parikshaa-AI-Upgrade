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
total_m = total_r = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 3 and row[1].isdigit() and row[2].isdigit(), "p, m and r")
    m, r = int(row[1]), int(row[2])
    need(0.00001 <= float(row[0]) <= 1 and len(row[0].partition(".")[2]) <= 5, "p from 0.00001 to 1, at most 5 decimals")
    need(1 <= m <= 1000 and 1 <= r <= 1000, "m and r from 1 to 1000")
    total_m += m
    total_r += r
    ints(m, 1, 1000000)
    q = line().split()
    need(len(q) == r and all(0.0001 <= float(v) <= 0.999 and len(v.partition(".")[2]) <= 4 for v in q), "r chances from 0.0001 to 0.999, at most 4 decimals")
need(total_m <= 10000 and total_r <= 10000, "the sums of m and of r are at most 10000")

need(AT == len(DATA), "extra lines at the end")
