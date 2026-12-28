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
slips = routes = 0
for _ in range(t):
    R, s = ints(2, 1, 30000)
    slips += s
    routes += R
    trains = 0
    for _ in range(s):
        row = line().split()
        need(len(row) == 4 and row[0].isdigit() and row[1].isdigit(), "route, count, mean, var")
        need(1 <= int(row[0]) <= R and int(row[1]) <= 100000, "a route from 1 to R, a count up to 100000")
        need(abs(float(row[2])) <= 1000000 and 0 <= float(row[3]) <= 1000000, "mean or var out of range")
        trains += int(row[1])
    need(trains > 0, "a case has at least one train")
need(slips <= 30000 and routes <= 30000, "the sums of s and R are at most 30000")

need(AT == len(DATA), "extra lines at the end")
