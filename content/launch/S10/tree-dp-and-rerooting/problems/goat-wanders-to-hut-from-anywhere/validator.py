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


n, k = ints(2, 1, 30000)
need(k <= n, "more huts than villages")
huts = ints(k, 1, n)
need(len(set(huts)) == k, "a village is listed twice")
boss = list(range(n + 1))
def root(x):
    while boss[x] != x:
        boss[x] = boss[boss[x]]
        x = boss[x]
    return x
for _ in range(n - 1):
    u, v, t, w = ints(4, 1)
    need(u <= n and v <= n, "no such village")
    need(t <= 1000 and w <= 1000, "t and w are at most 1000")
    a, b = root(u), root(v)
    need(a != b, "the trails do not form a tree")
    boss[a] = b

need(AT == len(DATA), "extra lines at the end")
