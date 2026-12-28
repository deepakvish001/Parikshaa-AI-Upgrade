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
total = made = 0
def row(n):
    r = line().split()
    need(len(r) == n and all(-1000 <= float(x) <= 1000 for x in r), "numbers from -1000 to 1000, as many as asked")
for _ in range(t):
    head = [int(x) for x in line().split()]
    d = head[0]
    need(1 <= d <= 3 and len(head) == d + 2, "d, the lengths, q")
    shape, q = head[1:-1], head[-1]
    n = 1
    for s in shape:
        need(s >= 1, "a length is at least 1")
        n *= s
    need(1 <= q <= 20, "q from 1 to 20")
    total += n
    row(n)
    for _ in range(q):
        w = line().split()
        need(len(w) >= 4 and w[-1] == ";" and w[0] in ("rows", "along"), "the kind of a pick")
        lens = [int(x) for x in w[2:-1]]
        m = 1
        for s in lens:
            need(s >= 1, "a length is at least 1")
            m *= s
        if w[0] == "rows":
            need(len(lens) <= 2 and (w[1] == "none" or 0 <= int(w[1]) < shape[0]), "rows")
            ints(m, -shape[0], shape[0] - 1)
            m *= n // shape[0]
        else:
            axis = int(w[1])
            need(-d <= axis < d and len(lens) == d, "axis")
            axis %= d
            need(all(lens[a] == shape[a] for a in range(d) if a != axis), "the same lengths except along the axis")
            ints(m, -shape[axis], shape[axis] - 1)
        made += m
        row(m)
need(total <= 40000 and made <= 60000, "total sizes")

need(AT == len(DATA), "extra lines at the end")
