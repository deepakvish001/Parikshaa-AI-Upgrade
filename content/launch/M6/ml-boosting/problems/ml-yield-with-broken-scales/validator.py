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


t = ints(1, 1, 20)[0]
total = 0
for _ in range(t):
    district, n, m, p = ints(4, 0, 100000)
    if district == 0:
        need(10 <= n <= 40 and 1 <= m <= 500 and 1 <= p <= 4, "a practice case: n from 10 to 40, p up to 4")
    else:
        need(1500 <= n <= 5000 and 200 <= m <= 500 and 4 <= p <= 6, "n from 1500 to 5000, m from 200 to 500, p from 4 to 6")
    total += n
    for i in range(n + m):
        v = [float(c) for c in line().split()]
        need(len(v) == p + (i < n) and all(0 <= c <= 100 for c in v[:p]) and 0 <= v[-1] <= 2000, "p readings from 0 to 100 and, for training, y")
need(total <= 9000, "the sum of n is at most 9000")

need(AT == len(DATA), "extra lines at the end")
