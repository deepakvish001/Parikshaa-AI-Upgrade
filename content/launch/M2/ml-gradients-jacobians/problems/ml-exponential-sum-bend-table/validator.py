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
total = square = 0


def reals(k):
    row = [float(v) for v in line().split()]
    need(len(row) == k and all(-3 <= v <= 3 for v in row), "%d numbers from -3 to 3" % k)
    return row


for _ in range(t):
    n, d = ints(2, 1, 5000)
    need(d <= 200, "d is at most 200")
    total += n * d
    square += d * d
    reals(n)
    x = reals(d)
    for _ in range(n):
        need(abs(sum(a * b for a, b in zip(reals(d), x))) <= 10.000001, "a dot product is from -10 to 10")
need(total <= 100000 and square <= 40000, "the sums are too large")

need(AT == len(DATA), "extra lines at the end")
