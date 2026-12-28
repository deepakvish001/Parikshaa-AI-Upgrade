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


def floats(count, lo, hi):
    row = [float(x) for x in line().split()]
    need(len(row) == count and all(lo <= x <= hi for x in row), "a row of %d numbers in range" % count)
    return row


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


for _ in range(t):
    head = line().split()
    need(len(head) == 3, "n, m and limit")
    n, m, limit = int(head[0]), int(head[1]), float(head[2])
    need(1 <= n <= 2000 and 1 <= m <= 2000 and 0.1 <= limit <= 50, "n, m and limit in range")
    total += n * m
    cams = []
    for _ in range(2):
        k = floats(4, 0, 3000)
        need(min(k[0], k[1]) >= 50 and max(k[2], k[3]) <= 2000, "a lens in range")
        R = [floats(3, -1.000001, 1.000001) for _ in range(3)]
        for i in range(3):
            for j in range(3):
                need(abs(dot(R[i], R[j]) - (i == j)) < 1e-11, "R is a rotation")
        a, b, c = R
        d = a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0])
        need(d > 0, "R is not a mirror")
        cams.append((k, R, floats(3, -100, 100)))
    (k1, R1, t1), (k2, R2, t2) = cams
    C1 = [-dot(c, t1) for c in zip(*R1)]
    e = [dot(r, C1) + s for r, s in zip(R2, t2)]
    need(dot(e, e) >= 0.01, "the cameras stand apart")
    e = [k2[0] * e[0] + k2[2] * e[2], k2[1] * e[1] + k2[3] * e[2], e[2]]
    F = []
    for j in range(3):
        p = [1.0 if i == j else 0.0 for i in range(3)]
        x = [(p[0] - k1[2] * p[2]) / k1[0], (p[1] - k1[3] * p[2]) / k1[1], p[2]]
        w = [dot(c, x) for c in zip(*R1)]
        y = [dot(r, w) for r in R2]
        y = [k2[0] * y[0] + k2[2] * y[2], k2[1] * y[1] + k2[3] * y[2], y[2]]
        F.append([e[1] * y[2] - e[2] * y[1], e[2] * y[0] - e[0] * y[2], e[0] * y[1] - e[1] * y[0]])
    whole = sum(x * x for f in F for x in f[:2]) ** 0.5
    clicks = [floats(2, -20000, 20000) + [1.0] for _ in range(n)]
    cars = [floats(2, -20000, 20000) + [1.0] for _ in range(m)]
    for p in clicks:
        l = [dot(p, [f[i] for f in F]) for i in range(3)]
        size = (l[0] ** 2 + l[1] ** 2) ** 0.5
        need(size > 1e-5 * whole, "every click has a line")
        need(abs(l[2]) >= 0.001 * size, "c is not near 0")
        if n * m <= 40000:
            two = []
            for q in cars:
                g = [dot(f, q) for f in F]
                two.append(abs(dot(l, q)) / (size ** 2 + g[0] ** 2 + g[1] ** 2) ** 0.5)
            two.sort()
            need(abs(two[0] - limit) > 1e-7 and (m == 1 or two[1] - two[0] > 1e-7), "no near ties")
need(total <= 4000000, "the sum of n times m is at most 4000000")

need(AT == len(DATA), "extra lines at the end")
