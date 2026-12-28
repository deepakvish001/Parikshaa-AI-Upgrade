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


def row(count):
    got = [float(v) for v in line().split()]
    need(len(got) == count and all(-10 <= v <= 10 for v in got), "%d values from -10 to 10" % count)
    return got


for _ in range(t):
    N, D, T = ints(3, 1, 1000)
    need(D <= 40 and T <= 200, "D is at most 40 and T at most 200")
    total += N * D * T
    need(total <= 60000, "the sum of T * N * D is at most 60000")
    for _ in range(D + 1):
        row(D)
    left = 1.0
    for b in row(T):
        need(0.0001 <= b <= 0.95, "a beta is from 0.0001 to 0.95")
        left *= 1 - b
    need(left >= 0.00001, "the share left is at least 0.00001")
    for _ in range(N + T * N):
        row(D)

need(AT == len(DATA), "extra lines at the end")
