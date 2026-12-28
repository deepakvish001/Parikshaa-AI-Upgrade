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
    seed, kind, n, q, d = ints(5, 0, 10 ** 9)
    need(kind <= 3 and 30 <= n <= 6000 and 10 <= q <= 4000 and 2 <= d <= 8, "sizes within the limits")
    total += n + q
    for _ in range(n):
        row = ints(d + 1, -1000000, 1000000)
        need(0 <= row[-1] <= 2, "a typed bin is 0, 1 or 2")
    for _ in range(q):
        ints(d, -1000000, 1000000)
need(total <= 12000, "the sum of n + q is at most 12000")

need(AT == len(DATA), "extra lines at the end")
