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


n = ints(1, 3, 20000)[0]
a = ints(n, 0, 10**6)
b = ints(n, 0, 10**6)
need(sum(a) == sum(b), "the totals must be equal")
seen = set()
boss = list(range(n + 1))
parts = n
for _ in range(n):
    u, v, c = ints(3, 1, 10**6)
    need(u <= n and v <= n and u != v, "a road must join two different clubs")
    need((min(u, v), max(u, v)) not in seen, "two roads join the same clubs")
    seen.add((min(u, v), max(u, v)))
    while boss[u] != u:
        boss[u] = boss[boss[u]]
        u = boss[u]
    while boss[v] != v:
        boss[v] = boss[boss[v]]
        v = boss[v]
    if u != v:
        boss[u] = v
        parts -= 1
need(parts == 1, "the map must be connected")

need(AT == len(DATA), "extra lines at the end")
