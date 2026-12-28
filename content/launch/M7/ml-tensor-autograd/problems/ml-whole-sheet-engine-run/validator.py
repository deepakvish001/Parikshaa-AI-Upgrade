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
def size(s):
    m = 1
    for x in s:
        m *= x
    return m
def joint(a, b):
    k = max(len(a), len(b))
    a, b = [1] * (k - len(a)) + list(a), [1] * (k - len(b)) + list(b)
    need(all(x == y or 1 in (x, y) for x, y in zip(a, b)), "shapes that broadcast")
    return [max(x, y) for x, y in zip(a, b)]
for _ in range(t):
    n = ints(1, 1, 40)[0]
    shape = []
    for i in range(n):
        name, *w = line().split()
        if name == "leaf":
            d = int(w[0])
            s = [int(x) for x in w[1:1 + d]]
            v = [float(x) for x in w[1 + d:]]
            need(1 <= d <= 4 and len(s) == d and min(s) >= 1 and len(v) == size(s), "a leaf with its values")
            need(all(-100 <= x <= 100 for x in v), "leaf values")
            total += len(v)
            shape.append(s)
            continue
        v = [None if x == "all" else int(x) for x in w]
        need(len(v) >= 1, "numbers after the name")
        near = v[1:] if name == "glue" else v[:2] if name in ("add", "mul", "matmul") else v[:1]
        need(len(near) >= 1 and all(x is not None and 0 <= x < i for x in near), "earlier lines")
        a = shape[near[0]]
        d = len(a)
        if name in ("add", "mul"):
            need(len(v) == 2, "two sheets")
            s = joint(a, shape[v[1]])
        elif name == "matmul":
            need(len(v) == 2, "two sheets")
            b = shape[v[1]]
            need(d >= 2 and len(b) >= 2 and a[-1] == b[-2], "matmul shapes")
            s = joint(a[:-2], b[:-2]) + [a[-2], b[-1]]
        elif name in ("tanh", "exp"):
            need(len(v) == 1, "one sheet")
            s = a
        elif name in ("sum", "max"):
            need(len(v) == 3 and v[2] in (0, 1) and (v[1] is None or -d <= v[1] < d), "axis and keep")
            gone = set(range(d)) if v[1] is None else {v[1] % d}
            s = [1 if j in gone else x for j, x in enumerate(a)] if v[2] else [x for j, x in enumerate(a) if j not in gone]
        elif name == "reshape":
            s = v[1:]
            need(len(s) >= 1 and min(s) >= 1 and size(s) == size(a), "the same count of numbers")
        elif name == "turn":
            need(sorted(v[1:]) == list(range(d)) and d >= 1, "every axis once")
            s = [a[j] for j in v[1:]]
        elif name == "pick":
            need(d >= 1 and len(v) >= 2 and all(-a[0] <= r < a[0] for r in v[1:]), "rows")
            s = [len(v) - 1] + a[1:]
        else:
            need(name == "glue" and d >= 1 and -d <= v[0] < d, "a known op")
            axis = v[0] % d
            need(all(len(shape[b]) == d and all(shape[b][j] == a[j] for j in range(d) if j != axis) for b in near), "glue shapes")
            s = a[:axis] + [sum(shape[b][axis] for b in near)] + a[axis + 1:]
        need(len(s) <= 4 and size(s) <= 2000000, "size of a sheet")
        shape.append(s)
need(total <= 60000, "total size")

need(AT == len(DATA), "extra lines at the end")
