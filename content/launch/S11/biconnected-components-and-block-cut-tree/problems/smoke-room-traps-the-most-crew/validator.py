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


n, m, k = ints(3, 0)
need(1 <= n <= 50000 and m <= 60000 and 1 <= k <= n, "n, m or k out of range")
ints(n, 0, 100000)
doors = ints(k, 1, n)
need(len(set(doors)) == k, "doors repeat")
root = list(range(n + 1))
def top(x):
    while root[x] != x:
        root[x] = root[root[x]]
        x = root[x]
    return x
seen = set()
for x in doors:
    root[top(x)] = 0
for _ in range(m):
    a, b = ints(2, 1, n)
    need(a != b, "self passage")
    need((min(a, b), max(a, b)) not in seen, "passage repeats")
    seen.add((min(a, b), max(a, b)))
    x, y = top(a), top(b)
    if x == 0:
        x, y = y, x
    root[x] = y
need(all(top(i) == 0 for i in range(1, n + 1)), "some room cannot reach a door")

need(AT == len(DATA), "extra lines at the end")
