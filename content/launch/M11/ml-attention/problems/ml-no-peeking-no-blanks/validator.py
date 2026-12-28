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
pairs = size = 0
for _ in range(t):
    B, T, d, m = ints(4, 1, 1000)
    need(B <= 32 and d <= 16 and m <= 16, "B is at most 32, d and m at most 16")
    pairs += B * T * T
    size += B * T * (2 * d + m)
    ints(B, 1, T)
    for cols in (d, d, m):
        for _ in range(B * T):
            got = [float(x) for x in line().split()]
            need(len(got) == cols and all(-1000 <= x <= 1000 for x in got), "a row of numbers from -1000 to 1000")
need(pairs <= 4000000, "the sum of B * T * T is at most 4000000")
need(size <= 100000, "the sum of B * T * (2 * d + m) is at most 100000")

need(AT == len(DATA), "extra lines at the end")
