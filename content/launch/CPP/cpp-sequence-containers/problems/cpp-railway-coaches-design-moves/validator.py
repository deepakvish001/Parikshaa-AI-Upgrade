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


k, q = ints(2, 1)
need(k <= 100 and q <= 80000, "k or q is too large")
nxt, prv = {}, {}


def link(x, y):
    nxt[x] = y
    prv[y] = x


def cut(a, b):
    link(prv[a], nxt[b])


def after(x, a, b):
    y = nxt[x]
    link(x, a)
    link(b, y)


for t in range(1, k + 1):
    link(-2 * t, -2 * t - 1)
on, shed, made = set(), [], 0
for _ in range(q):
    p = [int(x) for x in line().split()]
    need(len(p) >= 2 and 1 <= p[0] <= 8, "bad line")
    op = p[0]
    need(len(p) == {2: 3, 3: 4}.get(op, 2), "bad number of values")
    if op in (1, 6, 7, 8):
        need(1 <= p[1] <= k, "no such track")
    if op == 1:
        made += 1
        on.add(made)
        after(prv[-2 * p[1] - 1], made, made)
    elif op == 2:
        c, d = p[1], p[2]
        need(c in on and d in on and c != d, "bad coaches")
        cut(c, c)
        after(d, c, c)
    elif op == 3:
        a, b, t = p[1], p[2], p[3]
        need(a in on and b in on and 1 <= t <= k, "bad block")
        x = a
        while x != b:
            x = nxt[x]
            need(x > 0, "b is not behind a")
        cut(a, b)
        after(prv[-2 * t - 1], a, b)
    elif op == 4:
        need(p[1] in on, "no such coach")
        on.remove(p[1])
        cut(p[1], p[1])
    elif op == 5:
        need(p[1] in on, "no such coach")
    elif op == 6 and nxt[-2 * p[1]] > 0:
        c = nxt[-2 * p[1]]
        cut(c, c)
        on.remove(c)
        shed.append(c)
    elif op == 7 and shed:
        c = shed.pop(0)
        on.add(c)
        after(-2 * p[1], c, c)

need(AT == len(DATA), "extra lines at the end")
