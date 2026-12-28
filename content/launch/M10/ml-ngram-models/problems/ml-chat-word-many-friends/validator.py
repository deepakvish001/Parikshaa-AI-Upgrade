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
size = pairs = asked = 0
for _ in range(t):
    H, V, M, q = ints(4, 0, 100000)
    need(1 <= H <= 1000 and 1 <= V <= 1000 and 1 <= q <= 5000, "sizes in range")
    size += H * V
    pairs += M
    asked += q
    x = [float(s) for s in line().split()]
    need(len(x) == 4 and min(x) >= 0 and x[0] <= 1 and x[1] <= 2 and x[2] <= 3 and x[3] <= 1, "d and e in range")
    if M:
        ints(M, 0, H - 1)
        ints(M, 0, V - 1)
    else:
        need(line().strip() == "" and line().strip() == "", "two empty lines")
    for _ in range(q):
        a, b = ints(2, 0, 999)
        need(a < H and b < V, "an asked cell is inside the table")
need(size <= 400000 and pairs <= 100000 and asked <= 10000, "the sums of H * V, M and q")

need(AT == len(DATA), "extra lines at the end")
