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


n, d = line().split()
n, d = int(n), int(d)
need(3 <= n <= 40000, "n out of range")
need(0 <= d <= 10**15, "d out of range")
p = [ints(2, -10**7, 10**7) for _ in range(n)]
e = [(p[(k + 1) % n][0] - p[k][0], p[(k + 1) % n][1] - p[k][1]) for k in range(n)]
turns = 0
for k in range(n):
    a, b = e[k], e[(k + 1) % n]
    need(a[0] * b[1] - a[1] * b[0] > 0, "the polygon must be strictly convex and counter-clockwise")
    lower_a = a[1] < 0 or (a[1] == 0 and a[0] < 0)
    lower_b = b[1] < 0 or (b[1] == 0 and b[0] < 0)
    if lower_a and not lower_b:
        turns += 1
need(turns == 1, "the polygon must go around once")

need(AT == len(DATA), "extra lines at the end")
