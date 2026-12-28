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


t = ints(1, 1, 60)[0]
size = asked = 0
for _ in range(t):
    first = line().split()
    need(len(first) == 4, "H, V, q and d")
    H, V, q, d = int(first[0]), int(first[1]), int(first[2]), float(first[3])
    need(1 <= H <= 1000 and 1 <= V <= 1000 and 1 <= q <= 5000 and 0.01 <= d <= 0.99, "sizes and d in range")
    size += H * V
    asked += q
    need(sum(ints(V, 0, 1000000)) > 0, "at least one u is not 0")
    for _ in range(H):
        ints(V, 0, 1000000)
    for _ in range(q):
        a, b = ints(2, 0, 999)
        need(a < H and b < V, "an asked cell is inside the table")
need(size <= 200000 and asked <= 10000, "the sums of H * V and q")

need(AT == len(DATA), "extra lines at the end")
