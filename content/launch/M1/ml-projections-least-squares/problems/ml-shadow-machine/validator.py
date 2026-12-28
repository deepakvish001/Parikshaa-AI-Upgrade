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
    m, k, count = ints(3, 1, 12000)
    need(k <= 12 and k <= m and count <= 1000, "k is at most 12 and at most m, count at most 1000")
    total += m * (k + count)
    need(total <= 80000, "the sum of m * (k + count) is at most 80000")
    for size in [k] * m + [m] * count:
        row = line().split()
        need(len(row) == size and all(abs(float(v)) <= 100 for v in row), "%d numbers from -100 to 100" % size)

need(AT == len(DATA), "extra lines at the end")
