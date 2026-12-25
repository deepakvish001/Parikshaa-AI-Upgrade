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


q, = ints(1, 1)
need(q <= 100000, "q is too large")
size = []
alive = []
rep = 0
for _ in range(q):
    p = line().split()
    k = int(p[0])
    need(1 <= k <= 6, "bad kind")
    if k == 1:
        size.append(0)
        alive.append(True)
        continue
    x = int(p[1])
    need(0 <= x < len(size) and alive[x], "bad member")
    if k == 2:
        size[x] += 1
    elif k == 3:
        need(0 <= int(p[2]) < size[x], "bad book")
        size[x] -= 1
    elif k == 4:
        y = int(p[2])
        need(0 <= y < len(size) and alive[y] and y != x, "bad friend")
        size[y] += size[x]
        size[x] = 0
    elif k == 5:
        alive[x] = False
    else:
        rep += 1
need(len(size) <= 1000 and rep <= 1000, "too many")

need(AT == len(DATA), "extra lines at the end")
