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
sn = sm = 0
for _ in range(t):
    n, m = ints(2, 1, 40000)
    sn += n
    sm += m
    need(sum(ints(n, 0, 10000)) >= 1, "at least one ticket")
    row = [float(x) for x in line().split()]
    need(len(row) == m and all(0 <= x < 1 and x * 4096 == int(x * 4096) for x in row), "m values of u in 4096ths")
need(sn <= 40000 and sm <= 40000, "the sums of n and m are at most 40000")

need(AT == len(DATA), "extra lines at the end")
