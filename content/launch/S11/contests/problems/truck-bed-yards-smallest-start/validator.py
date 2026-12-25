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


n, q = ints(2, 1, 20000)
ints(n, -1000, 1000)
ints(n, 0, 100000)
boss = list(range(n + 1))


def root(x):
    while boss[x] != x:
        boss[x] = boss[boss[x]]
        x = boss[x]
    return x


for _ in range(n - 1):
    u, v = ints(2, 1, n)
    ru, rv = root(u), root(v)
    need(ru != rv, "the roads must form a tree")
    boss[ru] = rv
for _ in range(q):
    kind, p, r, s = ints(4, -1000, 100000)
    need(1 <= p <= n, "yard")
    if kind == 1:
        need(-1000 <= r <= 1000 and 0 <= s <= 100000, "change")
    else:
        need(kind == 2 and 1 <= r <= n and 0 <= s <= 100000, "trip")

need(AT == len(DATA), "extra lines at the end")
