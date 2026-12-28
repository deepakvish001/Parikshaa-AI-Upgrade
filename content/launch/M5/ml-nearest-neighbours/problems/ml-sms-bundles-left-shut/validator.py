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
    n, m, d, B = ints(4, 1, 20000)
    need(m <= 1000 and d <= 8 and B <= 200, "m, d or B is out of range")
    olds += n
    news += m
    rows = [ints(d + 1, 0, 1000) for _ in range(n)]
    balls = [ints(d + 1, 0, 3000) for _ in range(B)]
    need(all(max(c[:d]) <= 1000 for c in balls), "a centre has numbers up to 1000")
    for x in rows:
        need(x[d] < B, "a bundle is from 0 to B - 1")
        c = balls[x[d]]
        need(sum((x[j] - c[j]) ** 2 for j in range(d)) <= c[d] ** 2, "every message lies within the radius of its bundle")
    for _ in range(m):
        ints(d, 0, 1000)
need(olds <= 20000 and news <= 1000, "the sum of n is at most 20000 and the sum of m at most 1000")

need(AT == len(DATA), "extra lines at the end")
