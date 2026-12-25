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


n, q = ints(2, 1, 30000)
root = list(range(n + 1))


def find(x):
    while root[x] != x:
        root[x] = root[root[x]]
        x = root[x]
    return x


for _ in range(n - 1):
    u, v = ints(2, 1, n)
    need(find(u) != find(v), "the tunnels do not form one tree")
    root[find(u)] = find(v)
total = 0
for _ in range(q):
    row = [int(t) for t in line().split()]
    need(len(row) >= 3 and len(row) == 2 * row[0] + 1, "a night has k and k pairs")
    camps, reach = row[1::2], row[2::2]
    need(min(reach) >= 0 and max(reach) <= n, "a reach is from 0 to n")
    need(min(camps) >= 1 and max(camps) <= n and len(set(camps)) == len(camps), "the camps are k different ruins")
    total += len(camps)
need(total <= 30000, "the sum of all k is at most 30000")

need(AT == len(DATA), "extra lines at the end")
