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
    row = line().split()
    need(len(row) == count and all(lo <= float(x) <= hi for x in row), "%d numbers from %s to %s" % (count, lo, hi))
    return [float(x) for x in row]


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 3, "d, s and k")
    d, s, k = int(row[0]), float(row[1]), int(row[2])
    need(1 <= d <= 20000 and 0.0001 <= s <= 3 and 1 <= k <= 10**9, "d, s or k out of range")
    total += d
    a = floats(d, 0.01, 100)
    need(all(abs(s * x - 1) >= 1e-6 for x in a), "s times a curvature is too close to 1")
    floats(d, -100, 100)
    floats(d, -100, 100)
    floats(d, 0.1, 10)
need(total <= 20000, "the sum of d is at most 20000")

need(AT == len(DATA), "extra lines at the end")
