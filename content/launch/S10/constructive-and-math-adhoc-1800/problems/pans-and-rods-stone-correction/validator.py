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


n = ints(1, 3, 40000)[0]
ints(n, -10**4, 10**4)
root = list(range(n + 1))
seen = set()
joined = 0
for _ in range(n):
    a, b = ints(2, 1, n)
    need(a != b, "a rod joins two different pans")
    key = (min(a, b), max(a, b))
    need(key not in seen, "two rods join the same pans")
    seen.add(key)
    while root[a] != a:
        root[a] = root[root[a]]
        a = root[a]
    while root[b] != b:
        root[b] = root[root[b]]
        b = root[b]
    if a != b:
        root[a] = b
        joined += 1
need(joined == n - 1, "the pans are not all connected")

need(AT == len(DATA), "extra lines at the end")
