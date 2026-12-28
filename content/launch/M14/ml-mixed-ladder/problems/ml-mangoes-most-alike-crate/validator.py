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
total = 0
for _ in range(t):
    n, m, d, k = ints(4, 1, 5000)
    need(d <= 8 and k <= 10 and k <= n, "d up to 8, k up to 10 and up to n")
    total += (n + m) * d
    cols, crates = [[] for _ in range(d)], set()
    for i in range(n + m):
        row = line().split()
        need(len(row) == d + (i < n) and all(-1000 <= float(x) <= 1000 for x in row[:d]), "d values from -1000 to 1000")
        if i < n:
            crates.add(int(row[d]))
            for j in range(d):
                cols[j].append(float(row[j]))
    need(crates == set(range(k)), "every crate from 0 to k - 1 has a mango")
    for c in cols:
        if min(c) < max(c):
            u = sum(c) / n
            need(sum((x - u) ** 2 for x in c) / n >= 0.0001, "a spread of at least 0.01")
need(total <= 80000, "the sum of (n + m) d is at most 80000")

need(AT == len(DATA), "extra lines at the end")
