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
olds = news = 0
for _ in range(t):
    n, q, m = ints(3, 0, 30000)
    need(n >= 1 and 1 <= q <= 20000 and m <= 1000, "n, q or m is out of range")
    olds += n
    news += q
    ints(n, 1, 10 ** 9)
    ints(n, 0, 100000)
    ints(q, 1, 10 ** 9)
need(olds <= 30000 and news <= 20000, "the sums of n and q are too large")

need(AT == len(DATA), "extra lines at the end")
