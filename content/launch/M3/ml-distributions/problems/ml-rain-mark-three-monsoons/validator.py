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
    k, m = ints(2, 1, 40000)
    need(k <= 8, "k is at most 8")
    total += k * m
    ints(k, 1, 100)
    row = line().split()
    need(len(row) == k and all(0 <= float(x) <= 100 for x in row), "k means from 0 to 100")
    row = line().split()
    need(len(row) == k and all(10 <= float(x) <= 50 for x in row), "k sds from 10 to 50")
    row = line().split()
    need(len(row) == m and all(0.0001 <= float(x) <= 0.9999 for x in row), "m chances from 0.0001 to 0.9999")
need(total <= 120000, "the sum of k times m is at most 120000")

need(AT == len(DATA), "extra lines at the end")
