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
total = rays = 0


def floats(count, lo, hi):
    row = [float(x) for x in line().split()]
    need(len(row) == count and all(lo <= x <= hi for x in row), "a row of %d numbers in range" % count)
    return row


for _ in range(t):
    head = line().split()
    need(len(head) == 5, "n, slabs, b, near and far")
    n, s, b = int(head[0]), int(head[1]), int(head[2])
    near, far = float(head[3]), float(head[4])
    need(1 <= n <= 5000 and 1 <= s <= 256 and 1 <= b <= 50, "n, slabs and b in range")
    need(0 <= near < far <= 1000, "near is below far")
    total += n * s * b
    rays += n
    lens = floats(4, -5000, 5000)
    need(all(50 <= x <= 3000 for x in lens[:2]), "a lens in range")
    R = [floats(3, -1.000001, 1.000001) for _ in range(3)]
    for i in range(3):
        for j in range(3):
            need(abs(sum(x * y for x, y in zip(R[i], R[j])) - (i == j)) < 1e-10, "R is a rotation")
    p, q, r = R
    d = p[0] * (q[1] * r[2] - q[2] * r[1]) - p[1] * (q[0] * r[2] - q[2] * r[0]) + p[2] * (q[0] * r[1] - q[1] * r[0])
    need(d > 0, "R is not a mirror")
    floats(3, -1000, 1000)
    floats(3, 0, 1)
    for _ in range(b):
        ball = floats(8, -1000, 1000000)
        need(max(ball[:3]) <= 1000 and ball[3] >= 0.01 and ball[4] >= 0 and all(0 <= x <= 1 for x in ball[5:]), "a ball in range")
    for _ in range(n):
        floats(2, -5000, 5000)
need(rays <= 12000, "the sum of n is at most 12000")
need(total <= 5000000, "the sum of n times slabs times b is at most 5000000")

need(AT == len(DATA), "extra lines at the end")
