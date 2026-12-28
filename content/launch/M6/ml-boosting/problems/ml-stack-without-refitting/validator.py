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
size = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 6, "n, d, K, B, q, mu")
    n, d, K, B, q = (int(v) for v in row[:5])
    need(2 <= n <= 800 and 1 <= d <= 150 and 2 <= K <= n and 1 <= B <= 6 and 1 <= q <= 50 and 1 <= float(row[5]) <= 100, "sizes in range")
    size += n * d
    lams = [float(v) for v in line().split()]
    need(len(set(lams)) == B == len(lams) and min(lams) >= 1 and max(lams) <= 10000, "B different lam from 1 to 10000")
    seen = set()
    for _ in range(n):
        v = line().split()
        need(len(v) == d + 2 and all(-10 <= float(c) <= 10 for c in v[:d]) and -100 <= float(v[d]) <= 100, "a row of d numbers, y and the village")
        need(0 <= int(v[d + 1]) < K, "a village from 0 to K - 1")
        seen.add(int(v[d + 1]))
    need(len(seen) == K, "every village has a row")
    for _ in range(q):
        v = line().split()
        need(len(v) == d and all(-10 <= float(c) <= 10 for c in v), "a new row of d numbers")
need(size <= 120000, "the sum of n * d is at most 120000")

need(AT == len(DATA), "extra lines at the end")
