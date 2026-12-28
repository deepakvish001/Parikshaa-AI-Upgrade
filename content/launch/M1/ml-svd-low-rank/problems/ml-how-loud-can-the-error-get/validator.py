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
total = asked = 0
for _ in range(t):
    n, q = ints(2, 1, 20000)
    need(n <= 60, "n is at most 60")
    total += n * n
    asked += q
    for _ in range(n):
        row = line().split()
        need(len(row) == n and all(-1000 <= float(x) <= 1000 for x in row), "n numbers from -1000 to 1000")
    for _ in range(2):
        row = line().split()
        need(len(row) == q and all(0 <= float(x) <= 1e9 for x in row), "q errors from 0 to 1000000000")
need(total <= 10000 and asked <= 20000, "the sums of n * n and of q are in the limits")

need(AT == len(DATA), "extra lines at the end")
