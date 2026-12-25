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


n, m, q = ints(3, 1, 30000)
need(2 <= n <= 20000 and m >= n - 1 and q <= 20000, "bad n, m or q")
p = list(range(n + 1))
def f(x):
    while p[x] != x:
        p[x] = p[p[x]]
        x = p[x]
    return x
groups = n
for _ in range(m):
    u, v, c = ints(3, 1, 10**6)
    need(u <= n and v <= n and u != v, "bad road")
    a, b = f(u), f(v)
    if a != b:
        p[a] = b
        groups -= 1
need(groups == 1, "villages must be connected")
for _ in range(q):
    a, b = ints(2, 1, n)

need(AT == len(DATA), "extra lines at the end")
