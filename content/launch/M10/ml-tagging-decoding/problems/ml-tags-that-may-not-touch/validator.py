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
size = 0
for _ in range(t):
    n, c = ints(2, 1, 5000)
    need(c <= 40, "c is at most 40")
    K = 2 * c + 1
    size += n * K + K * K
    need(size <= 110000, "the sum of n * K + K * K is at most 110000")
    ints(n, -1, K - 1)
    for _ in range(K + n):
        row = [float(x) for x in line().split()]
        need(len(row) == K and all(-100 <= x <= 100 and x * 4 == int(x * 4) for x in row), "K multiples of 0.25 from -100 to 100")

need(AT == len(DATA), "extra lines at the end")
