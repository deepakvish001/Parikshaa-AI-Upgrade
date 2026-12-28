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


def floats(count):
    row = [float(x) for x in line().split()]
    need(len(row) == count and all(abs(x) <= 10000000 for x in row), "a row of %d numbers in range" % count)
    return row


def det(a, b, c):
    return a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0])


for _ in range(t):
    m, n = ints(2, 1, 6000)
    need(m <= 12, "at most 12 photos")
    total += n * m
    cams = []
    for _ in range(m):
        P = [floats(4) for _ in range(3)]
        size = sum(x * x for x in P[2][:3]) ** 0.5
        need(size > 0, "the last row is not 0")
        P = [[x / size for x in r] for r in P]
        d = det(P[0], P[1], P[2])
        need(abs(d) > 1e-6, "the left part can be inverted")
        cams.append([[x if d > 0 else -x for x in r] for r in P])
    for _ in range(n):
        row = floats(3 * m)
        N = [[0.0] * 4 for _ in range(3)]
        seen = []
        for j, P in enumerate(cams):
            s, u, v = row[3 * j:3 * j + 3]
            need(s in (0, 1), "s is 0 or 1")
            if s == 0:
                need(u == -1 and v == -1, "a mark not shown is -1 -1")
                continue
            need(max(abs(u), abs(v)) <= 20000, "a mark is in range")
            seen.append(P)
            for w, r in ((u, P[0]), (v, P[1])):
                a = [w * P[2][k] - r[k] for k in range(4)]
                for i in range(3):
                    for k in range(4):
                        N[i][k] += a[i] * a[k]
        if len(seen) < 2:
            continue
        d = det(N[0], N[1], N[2])
        need(d > 1e-9 * (N[0][0] + N[1][1] + N[2][2]) ** 3, "the place is unique")
        X = []
        for i in range(3):
            M = [[-r[3] if k == i else r[k] for k in range(3)] for r in N]
            X.append(det(M[0], M[1], M[2]) / d)
        for P in seen:
            need(abs(sum(a * b for a, b in zip(P[2], X + [1]))) > 0.001, "no depth is near 0")
need(total <= 24000, "the sum of n times m is at most 24000")

need(AT == len(DATA), "extra lines at the end")
