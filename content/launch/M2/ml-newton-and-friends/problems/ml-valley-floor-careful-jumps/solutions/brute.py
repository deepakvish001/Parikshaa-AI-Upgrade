import sys
import math


def smallest(M):
    d = len(M)
    M = [r[:] for r in M]
    for _ in range(60):
        if sum(M[i][j] ** 2 for i in range(d) for j in range(i)) < 1e-26:
            break
        for p in range(d):
            for q in range(p + 1, d):
                if M[p][q] == 0:
                    continue
                th = 0.5 * math.atan2(2 * M[p][q], M[q][q] - M[p][p])
                co, si = math.cos(th), math.sin(th)
                for k in range(d):
                    u, v = M[k][p], M[k][q]
                    M[k][p], M[k][q] = co * u - si * v, si * u + co * v
                for k in range(d):
                    u, v = M[p][k], M[q][k]
                    M[p][k], M[q][k] = co * u - si * v, si * u + co * v
    return min(M[i][i] for i in range(d))


def solve(H, r):
    d = len(r)
    M = [row[:] + [v] for row, v in zip(H, r)]
    for i in range(d):
        for q in range(d):
            if q != i:
                m = M[q][i] / M[i][i]
                for k in range(i, d + 1):
                    M[q][k] -= m * M[i][k]
    return [M[i][d] / M[i][i] for i in range(d)]


def height(A, b, c, x):
    total = 0.0
    for i in range(len(x)):
        total += c[i] * x[i] ** 4 / 4 - b[i] * x[i] + A[i][i] * x[i] ** 2 / 2
        for j in range(i):
            total += A[i][j] * x[i] * x[j]
    return total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, most = int(data[at]), int(data[at + 1])
        low, share, tol = map(float, data[at + 2:at + 5])
        at += 5
        rows = [[float(v) for v in data[at + i * d:at + i * d + d]] for i in range(d + 3)]
        at += (d + 3) * d
        A, b, c, x = rows[:d], rows[d], rows[d + 1], rows[d + 2]
        jumps = halvings = shifted = 0
        while jumps < most:
            g = [sum(A[i][j] * x[j] for j in range(d)) - b[i] + c[i] * x[i] ** 3 for i in range(d)]
            if math.sqrt(sum(v * v for v in g)) <= tol:
                break
            H = [[A[i][j] + (3 * c[i] * x[i] ** 2 if i == j else 0) for j in range(d)] for i in range(d)]
            e = smallest(H)
            if e < low:
                shifted += 1
                for i in range(d):
                    H[i][i] += low - e
            s = solve(H, [-v for v in g])
            down = sum(u * v for u, v in zip(g, s))
            here, t = height(A, b, c, x), 1.0
            while height(A, b, c, [u + t * v for u, v in zip(x, s)]) > here + share * t * down:
                t /= 2
                halvings += 1
            x = [u + t * v for u, v in zip(x, s)]
            jumps += 1
        print(" ".join("%.9f" % v for v in x))
        print(jumps, halvings, shifted)


main()
