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
    h = line().split()
    need(len(h) == 5, "n, d, q, g and gamma")
    n, d, q, g = (int(v) for v in h[:4])
    need(1 <= n <= 500 and 1 <= q <= 500 and 1 <= d <= 5 and 1 <= g <= 20, "a size is out of range")
    need(0.001 <= float(h[4]) <= 10, "gamma out of range")
    lams = [float(v) for v in line().split()]
    need(len(lams) == g and all(0.01 <= v <= 100 for v in lams), "g strengths from 0.01 to 100")
    need(all(a < b for a, b in zip(lams, lams[1:])), "strengths in rising order")
    total += n
    for i in range(n + q):
        row = line().split()
        need(len(row) == (d + 1 if i < n else d) and all(-100 <= float(v) <= 100 for v in row), "a row is wrong")
need(total <= 500, "the sum of n is at most 500")

need(AT == len(DATA), "extra lines at the end")
