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


n = ints(1, 1, 2 * 10**4)[0]
ints(n, 0, 100)
ints(n, 0, 10**12)
group = list(range(n + 1))
for _ in range(n - 1):
    u, v, w = ints(3, 1)
    need(u <= n and v <= n and w <= 1000, "a corridor is out of range")
    while group[u] != u:
        group[u] = group[group[u]]
        u = group[u]
    while group[v] != v:
        group[v] = group[group[v]]
        v = group[v]
    need(u != v, "the corridors must form a tree")
    group[u] = v

need(AT == len(DATA), "extra lines at the end")
