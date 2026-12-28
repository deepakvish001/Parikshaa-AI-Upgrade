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


t, tag = ints(2, 0, 1000000)
need(1 <= t <= 20, "t is from 1 to 20")
total = 0
for _ in range(t):
    n, u, d = ints(3, 1, 5000)
    need(n >= 10 and 3 <= d <= 14, "n or d is out of range")
    total += (n + u) * d
    old = []
    for _ in range(n):
        row = [float(w) for w in line().split()]
        need(len(row) == d and all(abs(v) <= 1000000 for v in row), "an old row needs d numbers in range")
        old.append(row)
    y = ints(n, 0, 1)
    need(abs(2 * sum(y) - n) <= 2, "the old answers must be balanced")
    for j in range(d):
        pairs = sorted((r[j], a) for r, a in zip(old, y))
        best = seen = 0
        for i, (v, a) in enumerate(pairs):
            seen += a
            if i + 1 == n or pairs[i + 1][0] != v:
                right = (i + 1 - seen) + (sum(y) - seen)
                best = max(best, right, n - right)
        need(best <= 0.85 * n or best >= 0.95 * n, "a column is neither honest nor filled in later")
    for _ in range(u):
        row = [float(w) for w in line().split()]
        need(len(row) == d and all(abs(v) <= 1000000 for v in row), "a new row needs d numbers in range")
need(total <= 120000, "the table is too large")

need(AT == len(DATA), "extra lines at the end")
