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


def floats(count, lo, hi):
    row = line().split()
    need(len(row) == count and all(lo <= float(v) <= hi for v in row), "numbers in range")
t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n, d, b, r = ints(4, 1, 3000)
    need(d <= 8 and b <= 15 and r <= 5, "d, B and R in range")
    total += n
    for _ in range(n):
        floats(d, 0, 10)
    floats(n, -100, 100)
    for _ in range(r):
        need(sorted(ints(n, 0, n - 1)) == list(range(n)), "an order holds every row once")
    for _ in range(b):
        m = ints(1, 1, 511)[0]
        F = ints(m, -1, d - 1)
        floats(m, 0, 10)
        L = ints(m, -1, m - 1)
        R = ints(m, -1, m - 1)
        floats(m, -100, 100)
        seen, stack = 0, [(0, 0)]
        while stack:
            k, h = stack.pop()
            seen += 1
            need(seen <= m and h <= 8, "a tree of at most 8 splits a path")
            need((L[k] == -1) == (R[k] == -1) == (F[k] == -1), "a leaf has no children")
            if L[k] != -1:
                stack += [(L[k], h + 1), (R[k], h + 1)]
        need(seen == m, "every node hangs under the root")
need(total <= 3000, "the sum of n is at most 3000")

need(AT == len(DATA), "extra lines at the end")
