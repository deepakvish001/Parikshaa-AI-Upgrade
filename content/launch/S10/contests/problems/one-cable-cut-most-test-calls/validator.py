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


n, m, k = ints(3, 1, 40000)
need(2 <= n <= 30000, "n")
need(n - 1 <= m, "m")
need(k <= 20000, "k")
up = list(range(n + 1))


def find(x):
    while up[x] != x:
        up[x] = up[up[x]]
        x = up[x]
    return x


for _ in range(m):
    u, v = ints(2, 1, n)
    need(u != v, "a cable from a tower to itself")
    up[find(u)] = find(v)
for _ in range(k):
    ints(2, 1, n)
need(len({find(x) for x in range(1, n + 1)}) == 1, "not connected")

need(AT == len(DATA), "extra lines at the end")
