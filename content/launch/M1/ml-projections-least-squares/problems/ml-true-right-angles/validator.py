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
    need(len(head) == 3, "n, d and tol")
    n, d, tol = int(head[0]), int(head[1]), float(head[2])
    need(1 <= n <= 2000 and 1 <= d <= 200, "n is at most 2000 and d at most 200")
    need(0.000001 <= tol <= 0.1, "tol is from 0.000001 to 0.1")
    total += n * d
    need(total <= 60000, "the sum of n * d is at most 60000")
    for _ in range(n):
        row = [abs(float(x)) for x in line().split()]
        need(len(row) == d and all(x == 0 or 0.99e-9 <= x <= 1e9 for x in row), "d numbers, each 0 or from 1e-9 to 1e9")

need(AT == len(DATA), "extra lines at the end")
