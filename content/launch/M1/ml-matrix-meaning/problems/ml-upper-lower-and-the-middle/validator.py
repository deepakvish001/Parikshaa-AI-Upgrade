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
    n = ints(1, 1, 200)[0]
    total += n * n
    size = 1.0
    for i in range(n):
        row = [float(x) for x in line().split()]
        need(len(row) == n and all(-1000 <= x <= 1000 for x in row), "n heights from -1000 to 1000")
        need(all(min(abs(x), abs(x - 1)) <= 1.01e-12 or min(abs(x), abs(x - 1)) >= 0.99e-4 for x in row), "a height too near to 0 or 1")
        size *= row[i]
    need(abs(size) <= 1e15, "the size is at most 1e15")
need(total <= 80000, "the sum of n * n is at most 80000")

need(AT == len(DATA), "extra lines at the end")
