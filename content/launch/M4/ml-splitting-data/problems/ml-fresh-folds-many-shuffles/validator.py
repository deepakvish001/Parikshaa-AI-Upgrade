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


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    n, k, r = ints(3, 1, 20000)
    need(n >= 2, "n is at least 2")
    need(2 <= k <= min(200, n), "k is from 2 to 200 and not above n")
    need(r <= 100, "at most 100 shuffles")
    ints(n, 0, 1000000)
    ints(n, 0, 1000)
    for _ in range(r):
        need(sorted(ints(n, 0, n - 1)) == list(range(n)), "each shuffle holds every row once")
    total += n * r
need(total <= 160000, "the sum of n times R is at most 160000")

need(AT == len(DATA), "extra lines at the end")
