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
total = given = 0
for _ in range(t):
    n, w, d, e, seed, step = ints(6, 0, 1000000)
    need(1 <= n <= 200000 and 1 <= w <= 200000 and 1 <= d <= 2 and 1 <= e <= 2 and 1 <= step <= n, "sizes within the limits")
    total += n
    if seed == 0:
        given += n
        for cols, lo, hi in ((d, 1e-9, 1e9), (d, 1e-9, 1e9), (e, -100, 100)):
            for _ in range(n):
                row = line().split()
                need(len(row) == cols and all(lo <= float(x) <= hi for x in row), "a row of numbers within its limits")
need(total <= 200000 and given <= 5000, "the sum of n is at most 200000, and 5000 for given numbers")

need(AT == len(DATA), "extra lines at the end")
