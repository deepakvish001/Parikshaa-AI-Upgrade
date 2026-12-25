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


n, m = ints(2, 1, 40000)
need(2 <= n <= 30000 and m >= n - 1, "n or m out of range")
comp = list(range(n + 1))


def find(x):
    while comp[x] != x:
        comp[x] = comp[comp[x]]
        x = comp[x]
    return x


for i in range(m):
    a, b, price = ints(3, 1, 10**9)
    need(a <= n and b <= n and a != b, "bad road")
    if i < n - 1:
        need(find(a) != find(b), "the plan has a cycle")
        comp[find(a)] = find(b)

need(AT == len(DATA), "extra lines at the end")
