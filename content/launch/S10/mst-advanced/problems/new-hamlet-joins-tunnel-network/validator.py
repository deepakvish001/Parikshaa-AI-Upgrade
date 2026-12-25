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


n, q = ints(2, 1, 15000)
need(q <= 10000, "q out of range")
comp = list(range(n + 1))


def find(x):
    while comp[x] != x:
        comp[x] = comp[comp[x]]
        x = comp[x]
    return x


for _ in range(n - 1):
    a, b, w = ints(3, 1, 10**9)
    need(a <= n and b <= n and find(a) != find(b), "not a tree")
    comp[find(a)] = find(b)
used = 0
for _ in range(q):
    row = ints(None, 1, 10**9)
    k = row[0]
    need(len(row) == 2 * k + 1, "wrong number of pairs")
    need(all(x <= n for x in row[1::2]), "bad village")
    used += k
need(used <= 20000, "too many new tunnels")

need(AT == len(DATA), "extra lines at the end")
