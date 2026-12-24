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


n, m, q = ints(3, 1, 2 * 10**4)
need(n >= 2 and m >= n - 1, "bad n or m")
group = list(range(n + 1))


def find(x):
    while group[x] != x:
        group[x] = group[group[x]]
        x = group[x]
    return x


parts = n
for _ in range(m):
    u, v, c = ints(3, 1, 10**6)
    need(u <= n and v <= n and u != v, "bad quote")
    a, b = find(u), find(v)
    if a != b:
        group[a] = b
        parts -= 1
need(parts == 1, "the quotes do not connect every village")
for _ in range(q):
    u, v, c = ints(3, 1, 10**6)
    need(u <= n and v <= n and u != v, "bad offer")

need(AT == len(DATA), "extra lines at the end")
