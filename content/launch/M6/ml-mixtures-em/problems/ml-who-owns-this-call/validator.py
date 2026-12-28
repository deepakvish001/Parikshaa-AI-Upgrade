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
    row = [float(v) for v in line().split()]
    need(len(row) == count and all(lo <= v <= hi for v in row), "%d numbers from %s to %s" % (count, lo, hi))
    return row


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n, d, k = ints(3, 1, 5000)
    need(d <= 8 and k <= 8, "d and k are at most 8")
    total += n
    for _ in range(n):
        floats(d, -500, 500)
    need(abs(sum(floats(k, 0, 1)) - 1) < 1e-9, "the weights add up to 1")
    for _ in range(k):
        floats(d, -500, 500)
    for _ in range(k):
        floats(d, 0.05, 1000)
need(total <= 5000, "the sum of n is at most 5000")

need(AT == len(DATA), "extra lines at the end")
