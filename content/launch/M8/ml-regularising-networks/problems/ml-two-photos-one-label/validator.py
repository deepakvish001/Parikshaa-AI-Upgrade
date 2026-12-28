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


def numbers(m, lo, hi):
    row = line().split()
    need(len(row) == m and all(lo <= float(v) <= hi for v in row), "%d numbers from %s to %s" % (m, lo, hi))


for _ in range(t):
    n, d, k = ints(3, 1, 20000)
    need(2 <= k <= 100, "2 to 100 classes")
    total += n * d + d * k
    need(total <= 40000, "the sum of the sizes")
    for _ in range(n):
        numbers(d, -100, 100)
    ints(n, 0, k - 1)
    perm = ints(n, 0, n - 1)
    need(sorted(perm) == list(range(n)), "perm names every row once")
    numbers(n, 0, 1)
    for _ in range(d):
        numbers(k, -100, 100)
    numbers(k, -100, 100)

need(AT == len(DATA), "extra lines at the end")
