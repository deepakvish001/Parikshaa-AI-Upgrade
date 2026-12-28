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
turns = points = 0


def floats(count, lo, hi):
    row = [float(x) for x in line().split()]
    need(len(row) == count and all(lo <= x <= hi for x in row), "a row of %d numbers in range" % count)
    return row


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


for _ in range(t):
    k, n = ints(2, 0, 8000)
    need(k <= 2000 and n >= 1, "k at most 2000, n at least 1")
    turns += k
    points += n
    qs = [floats(4, -20, 20) for _ in range(k)]
    need(all(0.1 <= dot(q, q) ** 0.5 <= 20 for q in qs), "the length of a quaternion is 0.1 to 20")
    m = [floats(3, -1.000001, 1.000001) for _ in range(3)]
    need(all(abs(dot(m[i], m[j]) - (i == j)) < 1e-12 for i in range(3) for j in range(3)), "mount has orthonormal rows")
    a, b, c = m
    need(a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]) > 0, "mount is not a mirror")
    for w, x, y, z in qs:
        s = 2 / (w * w + x * x + y * y + z * z)
        r = [[1 - s * (y * y + z * z), s * (x * y - w * z), s * (x * z + w * y)], [s * (x * y + w * z), 1 - s * (x * x + z * z), s * (y * z - w * x)], [s * (x * z - w * y), s * (y * z + w * x), 1 - s * (x * x + y * y)]]
        m = [[dot(row, [m[0][j], m[1][j], m[2][j]]) for j in range(3)] for row in r]
    d = [m[0][0], m[1][1], m[2][2]]
    for v in [1 + sum(d)] + [1 - sum(d) + 2 * e for e in d]:
        need(v < 1e-10 or v > 4e-8, "a number of the answer is 0 or clearly not 0")
    for _ in range(n):
        floats(3, -100, 100)
need(turns <= 2000 and points <= 8000, "the sums of k and n are in range")

need(AT == len(DATA), "extra lines at the end")
