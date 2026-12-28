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
    n, width, height, near = floats(4, 0.1, 12000)
    need(n == int(n) and n >= 1 and width == int(width) and height == int(height), "n, width and height are whole")
    need(1 <= width <= 4000 and 1 <= height <= 4000 and near <= 5, "picture and near are in range")
    total += n
    K = [floats(3, -100, 4000) for _ in range(3)]
    need(K[1][0] == 0 and K[2] == [0, 0, 1] and min(K[0][0], K[1][1]) >= 10 and abs(K[0][1]) <= 100 and min(K[0][2], K[1][2]) >= 0, "K has the form given")
    R = [floats(3, -1.000001, 1.000001) for _ in range(3)]
    need(all(abs(dot(R[i], R[j]) - (i == j)) < 1e-12 for i in range(3) for j in range(3)), "R has orthonormal rows")
    a, b, c = R
    need(a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]) > 0, "R is not a mirror")
    C = floats(3, -1000, 1000)
    for _ in range(int(n)):
        x, y, z, w = floats(4, -1000, 1000)
        need(w == 0 or abs(w) >= 0.1, "w is 0 or clearly not 0")
        d = [x, y, z] if w == 0 else [x / w - C[0], y / w - C[1], z / w - C[2]]
        X, Y, Z = [dot(r, d) for r in R]
        lim = 0 if w == 0 else near
        need(Z == lim or abs(Z - lim) > 1e-7, "depth is not a hair away from its limit")
        if Z > lim:
            u, v = dot(K[0], [X, Y, Z]) / Z, dot(K[1], [X, Y, Z]) / Z
            need(all(g == e or abs(g - e) > 1e-7 for g, e in ((u, 0), (u, width), (v, 0), (v, height))), "a pixel is not a hair away from an edge")
need(total <= 12000, "the sum of n is at most 12000")

need(AT == len(DATA), "extra lines at the end")
