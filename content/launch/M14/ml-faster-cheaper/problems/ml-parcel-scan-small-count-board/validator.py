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
total = asks = 0
for _ in range(t):
    n, q, r, w, p = ints(5, 1, 2147483647)
    need(n <= 40000 and q <= 20000 and r <= 6 and w <= 5000 and p >= 2, "sizes")
    total += n
    asks += q
    ints(n, 0, 1000000000)
    ints(n, 1, 100)
    ints(q, 0, 1000000000)
    ints(r, 1, p - 1)
    ints(r, 0, p - 1)
need(total <= 40000 and asks <= 20000, "the sums of n and q")

need(AT == len(DATA), "extra lines at the end")
