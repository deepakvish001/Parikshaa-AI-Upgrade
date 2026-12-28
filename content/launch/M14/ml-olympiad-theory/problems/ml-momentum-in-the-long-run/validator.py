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
tn = tm = 0
for _ in range(t):
    n, m = ints(2, 1, 50000)
    tn, tm = tn + n, tm + m
    need(tn <= 50000 and tm <= 5000, "sums of n and m in range")
    row = line().split()
    need(len(row) == n and all(0.01 <= float(x) <= 100 for x in row), "n curvatures from 0.01 to 100")
    for _ in range(m):
        s = line().split()
        need(len(s) == 3 and s[0] in ("0", "1") and 0 < float(s[1]) <= 100 and 0 <= float(s[2]) <= 2, "kind, step size, momentum in range")

need(AT == len(DATA), "extra lines at the end")
