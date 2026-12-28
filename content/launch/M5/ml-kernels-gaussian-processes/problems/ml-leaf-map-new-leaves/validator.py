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
for _ in range(t):
    head = line().split()
    need(len(head) == 5, "n m d k gamma")
    n, m, d, k = [int(x) for x in head[:4]]
    need(2 <= n <= 400 and 1 <= m <= 4000 and 1 <= d <= 6 and 1 <= k <= 4 and k < n, "a size is out of range")
    need(0.001 <= float(head[4]) <= 10, "gamma from 0.001 to 10")
    for _ in range(n + m):
        row = line().split()
        need(len(row) == d and all(-10 <= float(x) <= 10 for x in row), "d numbers from -10 to 10")

need(AT == len(DATA), "extra lines at the end")
