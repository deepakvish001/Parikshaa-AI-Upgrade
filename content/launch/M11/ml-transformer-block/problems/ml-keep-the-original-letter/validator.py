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
words = weights = 0
for _ in range(t):
    L, T, d = ints(3, 1, 1000)
    need(L <= 60 and d <= 60, "L and d are at most 60")
    words += T * d
    weights += L * d * d
    need(words <= 20000 and weights <= 60000, "the sums over all cases")
    for _ in range(T + L * d):
        row = line().split()
        need(len(row) == d and all(-20 <= float(v) <= 20 for v in row), "d numbers from -20 to 20")

need(AT == len(DATA), "extra lines at the end")
