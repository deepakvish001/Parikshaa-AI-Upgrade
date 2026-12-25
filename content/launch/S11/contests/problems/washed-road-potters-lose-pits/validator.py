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


n, m = ints(2, 1, 60000)
need(2 <= n <= 50000 and m >= n - 1, "bad n or m")
ints(n, 0, 100)
ints(n, 0, 100)
root = list(range(n + 1))
def up(x):
    while root[x] != x:
        root[x] = root[root[x]]
        x = root[x]
    return x
left = n
for _ in range(m):
    u, v = ints(2, 1, n)
    need(u != v, "a road joins two different hamlets")
    u, v = up(u), up(v)
    if u != v:
        root[u] = v
        left -= 1
need(left == 1, "the roads must connect all hamlets")

need(AT == len(DATA), "extra lines at the end")
