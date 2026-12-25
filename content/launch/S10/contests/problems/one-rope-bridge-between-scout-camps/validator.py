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


n, m, q = line().split()
n, m, q = int(n), int(m), int(q)
need(2 <= n <= 40000 and 1 <= q <= 30000 and n - 1 <= m <= 40000, "sizes")
up = list(range(n + 1))
def root(x):
    while up[x] != x:
        up[x] = up[up[x]]
        x = up[x]
    return x
seen = set()
parts = n
for _ in range(m):
    a, b = ints(2, 1, n)
    need(a != b and (min(a, b), max(a, b)) not in seen, "bad trail")
    seen.add((min(a, b), max(a, b)))
    x, y = root(a), root(b)
    if x != y:
        up[x] = y
        parts -= 1
need(parts == 1, "the trails must connect all camps")
for _ in range(q):
    s, t = ints(2, 1, n)
    need(s != t, "s and t must differ")

need(AT == len(DATA), "extra lines at the end")
