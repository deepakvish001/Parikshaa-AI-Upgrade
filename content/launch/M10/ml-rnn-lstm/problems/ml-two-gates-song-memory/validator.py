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


def nums(count, bound):
    row = line().split()
    need(len(row) == count, "a line has %d numbers" % count)
    need(all(abs(float(x)) <= bound for x in row), "a number is too large")


t = ints(1, 1, 60)[0]
for _ in range(t):
    n, T, d, k = ints(4, 1, 400)
    need(T <= 60 and d <= 40 and k <= 40, "T is at most 60, d and k at most 40")
    need(n * T * d <= 100000, "n * T * d is at most 100000")
    for _ in range(n * T):
        nums(d, 1000)
    for _ in range(n + 3 * d + 3 * k + 3):
        nums(k, 10)

need(AT == len(DATA), "extra lines at the end")
