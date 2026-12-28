import sys


def solve(M):
    # M: rows of numbers with the right side at the end
    k = len(M)
    for c in range(k):
        p = max(range(c, k), key=lambda r: abs(M[r][c]))
        M[c], M[p] = M[p], M[c]
        for r in range(k):
            if r != c and M[r][c]:
                f = M[r][c] / M[c][c]
                M[r] = [a - f * b for a, b in zip(M[r], M[c])]
    return [M[i][k] / M[i][i] for i in range(k)]


def area(p, q, s):
    return (q[0] - p[0]) * (s[1] - p[1]) - (q[1] - p[1]) * (s[0] - p[0])


def exact(ps, qs):
    # with the first spot moved to (0, 0) its c is the last number of H, so that number can be 1
    ox, oy = ps[0]
    M = []
    for (x, y), (u, v) in zip(ps, qs):
        x, y = x - ox, y - oy
        M.append([x, y, 1, 0, 0, 0, -u * x, -u * y, u])
        M.append([0, 0, 0, x, y, 1, -v * x, -v * y, v])
    h = solve(M) + [1.0]
    return [[h[i], h[i + 1], h[i + 2] - h[i] * ox - h[i + 1] * oy] for i in (0, 3, 6)]


def smallest_vector(M):
    # Jacobi: turn pairs of axes until the matrix is diagonal
    k = len(M)
    V = [[float(i == j) for j in range(k)] for i in range(k)]
    for _ in range(60):
        if sum(M[i][j] ** 2 for i in range(k) for j in range(i)) <= 1e-34 * sum(x * x for r in M for x in r):
            break
        for p in range(k):
            for q in range(p + 1, k):
                if M[p][q] == 0:
                    continue
                h = (M[q][q] - M[p][p]) / (2 * M[p][q])
                a = (1 if h >= 0 else -1) / (abs(h) + (h * h + 1) ** 0.5)
                c = 1 / (a * a + 1) ** 0.5
                s = a * c
                for r in M:
                    r[p], r[q] = c * r[p] - s * r[q], s * r[p] + c * r[q]
                M[p], M[q] = [c * x - s * y for x, y in zip(M[p], M[q])], [s * x + c * y for x, y in zip(M[p], M[q])]
                for r in V:
                    r[p], r[q] = c * r[p] - s * r[q], s * r[p] + c * r[q]
    low = min(range(k), key=lambda i: M[i][i])
    return [r[low] for r in V]


def tidy(ps):
    mx, my = sum(p[0] for p in ps) / len(ps), sum(p[1] for p in ps) / len(ps)
    k = 2 ** 0.5 / (sum(((p[0] - mx) ** 2 + (p[1] - my) ** 2) ** 0.5 for p in ps) / len(ps))
    return mx, my, k


def refit(ps, qs):
    ax, ay, ak = tidy(ps)
    bx, by, bk = tidy(qs)
    N = [[0.0] * 9 for _ in range(9)]
    for (x, y), (u, v) in zip(ps, qs):
        x, y, u, v = (x - ax) * ak, (y - ay) * ak, (u - bx) * bk, (v - by) * bk
        for r in ([x, y, 1, 0, 0, 0, -u * x, -u * y, -u], [0, 0, 0, x, y, 1, -v * x, -v * y, -v]):
            for i in range(9):
                for j in range(9):
                    N[i][j] += r[i] * r[j]
    g = smallest_vector(N)

    def go(x, y):
        x, y = (x - ax) * ak, (y - ay) * ak
        a, b, c = [g[i] * x + g[i + 1] * y + g[i + 2] for i in (0, 3, 6)]
        return a, b, c
    sign = 1 if go(*ps[0])[2] > 0 else -1

    def send(x, y):
        a, b, c = go(x, y)
        return a / c / bk + bx, b / c / bk + by, c * sign
    return send


def voters(send, ps, qs, limit):
    out = []
    for i, (p, q) in enumerate(zip(ps, qs)):
        u, v, c = send(*p)
        if c > 0 and (u - q[0]) ** 2 + (v - q[1]) ** 2 <= limit * limit:
            out.append(i)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, s, k = [int(x) for x in data[at:at + 3]]
        limit, flat, miss = [float(x) for x in data[at + 3:at + 6]]
        at += 6
        rows = [[float(x) for x in data[at + 4 * i:at + 4 * i + 4]] for i in range(n)]
        at += 4 * n
        ps, qs = [r[:2] for r in rows], [r[2:] for r in rows]
        samples = [[int(x) for x in data[at + 4 * i:at + 4 * i + 4]] for i in range(s)]
        at += 4 * s
        asks = [[float(x) for x in data[at + 2 * i:at + 2 * i + 2]] for i in range(k)]
        at += 2 * k
        best, chosen, looked = 0, [], 0
        for sample in samples:
            looked += 1
            good = True
            for out in range(4):
                three = [m for j, m in enumerate(sample) if j != out]
                d, e = area(*[ps[m] for m in three]), area(*[qs[m] for m in three])
                if abs(d) < flat or abs(e) < flat or (d > 0) != (e > 0):
                    good = False
            if good:
                H = exact([ps[m] for m in sample], [qs[m] for m in sample])

                def send(x, y):
                    a, b, c = [r[0] * x + r[1] * y + r[2] for r in H]
                    return (a / c, b / c, c) if c > 0 else (0, 0, -1)
                now = voters(send, ps, qs, limit)
                if len(now) > len(chosen):
                    best, chosen = looked, now
            if (1 - (len(chosen) / n) ** 4) ** looked <= miss:
                break
        if best == 0:
            print(0, looked, 0, 0)
            for _ in asks:
                print("0.000000 0.000000")
            continue
        send = refit([ps[i] for i in chosen], [qs[i] for i in chosen])
        print(best, looked, len(chosen), len(voters(send, ps, qs, limit)))
        for p in asks:
            print("%.6f %.6f" % send(*p)[:2])


main()
