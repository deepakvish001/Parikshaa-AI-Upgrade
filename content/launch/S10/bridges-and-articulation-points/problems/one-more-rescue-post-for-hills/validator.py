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


n, m, k = ints(3, 1, 50000)
need(2 <= n <= 30000, "n out of range")
need(n - 1 <= m, "too few roads")
need(k <= n, "k too big")
posts = ints(k, 1, n)
need(len(set(posts)) == k, "a village is listed twice")
root = list(range(n + 1))
def find(x):
    while root[x] != x:
        root[x] = root[root[x]]
        x = root[x]
    return x
parts = n
for _ in range(m):
    u, v = ints(2, 1, n)
    need(u != v, "a road joins a village to itself")
    a, b = find(u), find(v)
    if a != b:
        root[a] = b
        parts -= 1
need(parts == 1, "villages are not all connected")

need(AT == len(DATA), "extra lines at the end")
