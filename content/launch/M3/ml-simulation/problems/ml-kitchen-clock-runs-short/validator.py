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
    head = line().split()
    need(len(head) == 5 and head[0].isdigit(), "n, x0, s, a and b")
    n = int(head[0])
    x0, s, a, b = (float(v) for v in head[1:])
    need(1 <= n <= 30000, "n is from 1 to 30000")
    need(0.001 <= x0 <= 5000 and 0 <= s <= 3 and 0 <= a <= 200 and 0.01 <= b <= 100, "x0, s, a or b is out of range")
    total += n
    row = line().split()
    need(len(row) == n and all(-5 <= float(v) <= 5 for v in row), "n values of z")
    row = line().split()
    need(len(row) == n and all(0.000001 <= float(v) <= 0.999999 for v in row), "n values of u")
need(total <= 30000, "the sum of n is at most 30000")

need(AT == len(DATA), "extra lines at the end")
