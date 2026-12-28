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
    row = [float(x) for x in line().split()]
    need(len(row) == count and all(lo <= x <= hi for x in row), "%d numbers from %g to %g" % (count, lo, hi))
    return row


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    k, d, T = ints(3, 1, 200)
    need(k <= 12 and d <= 8 and T >= 3, "k at most 12, d at most 8, T at least 3")
    floats(d, 0.1, 2)
    need(all(abs(x) >= 0.1 for x in floats(d, -5, 5)), "a starting weight is not near 0")
    seen = set()
    for _ in range(k):
        r, m = floats(2, 0, 0.95)
        need(0.01 <= r <= 0.9, "a learning rate is from 0.01 to 0.9")
        seen.add((r, m))
    need(len(seen) == k, "the settings differ")
    for _ in range(k):
        floats(T, 0, 1000000)
    total += k * T
need(total <= 20000, "the sum of k * T is at most 20000")

need(AT == len(DATA), "extra lines at the end")
