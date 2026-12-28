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
total = 0
for _ in range(t):
    n = ints(1, 1, 20000)[0]
    total += n
    shape = []
    for i in range(n):
        w = line().split()
        v = [int(x) for x in w[1:]]
        if w[0] in ("leaf", "data"):
            need(1 <= len(v) <= 3 and all(x >= 1 for x in v), "1 to 3 axes")
            s = v
        else:
            need(all(0 <= x < i for x in v), "earlier lines")
            need(len(v) == (2 if w[0] in ("add", "mul", "matmul") else 1), "the number of inputs")
            if w[0] == "matmul":
                a, b = shape[v[0]], shape[v[1]]
                need(len(a) == 2 == len(b) and a[1] == b[0], "matmul shapes")
                s = [a[0], b[1]]
            elif w[0] in ("add", "mul"):
                a, b = shape[v[0]], shape[v[1]]
                k = max(len(a), len(b))
                a, b = [1] * (k - len(a)) + a, [1] * (k - len(b)) + b
                need(all(x == y or 1 in (x, y) for x, y in zip(a, b)), "broadcast shapes")
                s = [max(x, y) for x, y in zip(a, b)]
            else:
                need(w[0] in ("square", "tanh", "exp", "sum"), "a known op")
                s = [] if w[0] == "sum" else shape[v[0]]
        m = 1
        for x in s:
            m *= x
        need(m <= 1000000, "at most 1000000 numbers in a sheet")
        shape.append(s)
need(total <= 40000, "total lines")

need(AT == len(DATA), "extra lines at the end")
