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


n, m = ints(2, 0, 4 * 10**4)
need(1 <= n <= 2000, "n is between 1 and 2000")
need(m >= n - 1, "m is at least n - 1")
group = list(range(n + 1))
parts = n
for _ in range(m):
    u, v, c, s = ints(4, 0, 10**6)
    need(1 <= u <= n and 1 <= v <= n, "a plot number is between 1 and n")
    need(u != v, "a pipe joins two different plots")
    need(c >= 1, "a price is at least 1")
    need(s <= 1, "s is 0 or 1")
    while group[u] != u:
        group[u] = group[group[u]]
        u = group[u]
    while group[v] != v:
        group[v] = group[group[v]]
        v = group[v]
    if u != v:
        group[u] = v
        parts -= 1
need(parts == 1, "all possible pipes together must connect all plots")

need(AT == len(DATA), "extra lines at the end")
