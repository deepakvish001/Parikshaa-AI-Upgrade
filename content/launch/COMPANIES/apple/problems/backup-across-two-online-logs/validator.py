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


n, m, setup, need_ = ints(4, 0, 10**9)
need(1 <= n <= 2 * 10**4 and 1 <= m <= 2 * 10**4, "sizes out of range")
need(need_ >= 1, "need out of range")
for count in (n, m):
    last = -1
    for _ in range(count):
        s, e = ints(2, 0, 10**9)
        need(last < s < e, "windows must be separated and in order")
        last = e

need(AT == len(DATA), "extra lines at the end")
