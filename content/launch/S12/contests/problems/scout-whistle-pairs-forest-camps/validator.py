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


n = ints(1, 1, 30000)[0]
ints(n, 0, 10**9)
root = list(range(n + 1))
def find(a):
    while root[a] != a:
        root[a] = root[root[a]]
        a = root[a]
    return a
for _ in range(n - 1):
    u, v, w = ints(3, 1)
    need(u <= n and v <= n and w <= 10**4, "edge out of range")
    a, b = find(u), find(v)
    need(a != b, "the paths must form a tree")
    root[a] = b

need(AT == len(DATA), "extra lines at the end")
