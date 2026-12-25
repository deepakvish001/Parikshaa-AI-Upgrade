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


n, m = ints(2, 0, 50000)
need(1 <= n <= 30000, "n out of range")
ints(n, 0, 10**5)
fibre = line().strip()
need(len(fibre) == n and set(fibre) <= {"0", "1"} and "1" in fibre, "bad fibre string")
root = list(range(n + 1))


def find(x):
    while root[x] != x:
        root[x] = root[root[x]]
        x = root[x]
    return x


seen = set()
for _ in range(m):
    u, v = ints(2, 1, n)
    need(u != v, "a link from a tower to itself")
    key = (min(u, v), max(u, v))
    need(key not in seen, "two links between one pair")
    seen.add(key)
    root[find(u)] = find(v)
need(len({find(i) for i in range(1, n + 1)}) == 1, "the network is not connected")

need(AT == len(DATA), "extra lines at the end")
