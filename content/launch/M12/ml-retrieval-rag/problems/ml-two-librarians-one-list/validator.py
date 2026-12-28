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


def floats(count, lo, hi):
    row = line().split(" ")
    need(len(row) == count, "expected %d numbers" % count)
    need(all(lo <= float(x) <= hi for x in row), "a number is out of range")


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n, depth, c, k = ints(4, 1, 20000)
    need(depth <= 1000 and c <= 100 and k <= 200, "depth, c or k is too large")
    total += n
    floats(2, 0, 5)
    floats(n, 0, 500)
    floats(n, -1, 1)
need(total <= 40000, "the sum of n is at most 40000")

need(AT == len(DATA), "extra lines at the end")
