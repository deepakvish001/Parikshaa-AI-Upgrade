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


n, m, q = ints(3, 1, 35000)
need(2 <= n <= 20000, "n out of range")
need(q <= 25000, "q out of range")
up = [0, 0] + ints(n - 1, 1, n)
state = [0] * (n + 1)
state[1] = 2
for v in range(2, n + 1):
    walk = []
    while state[v] == 0:
        state[v] = 1
        walk.append(v)
        v = up[v]
    need(state[v] == 2, "the parents have a cycle")
    for w in walk:
        state[w] = 2
for _ in range(m + q):
    a, b = ints(2, 1, n)
    need(a != b, "the two villages must differ")

need(AT == len(DATA), "extra lines at the end")
