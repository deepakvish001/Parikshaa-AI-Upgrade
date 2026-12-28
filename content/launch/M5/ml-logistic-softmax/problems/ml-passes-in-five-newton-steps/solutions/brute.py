import sys
import math


def soft(z):
    return z + math.log1p(math.exp(-z)) if z > 0 else math.log1p(math.exp(z))


def solve(M, r):
    k = len(r)
    M = [row[:] + [q] for row, q in zip(M, r)]
    for c in range(k):
        best = max(range(c, k), key=lambda i: abs(M[i][c]))
        M[c], M[best] = M[best], M[c]
        for i in range(c + 1, k):
            f = M[i][c] / M[c][c]
            for j in range(c, k + 1):
                M[i][j] -= f * M[c][j]
    out = [0.0] * k
    for c in range(k - 1, -1, -1):
        out[c] = (M[c][k] - sum(M[c][j] * out[j] for j in range(c + 1, k))) / M[c][c]
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, steps, lam = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        v = [float(q) for q in data[at:at + d + 1]]
        at += d + 1
        rows = []
        for _ in range(n):
            rows.append(([1.0] + [float(q) for q in data[at:at + d]], data[at + d] == "1"))
            at += d + 1

        def loss(u):
            total = lam / 2 * sum(q * q for q in u)
            for a, passed in rows:
                z = sum(p * q for p, q in zip(a, u))
                total += soft(-z) if passed else soft(z)
            return total

        values = []
        for _ in range(steps):
            g = [lam * q for q in v]
            H = [[lam if i == j else 0.0 for j in range(d + 1)] for i in range(d + 1)]
            for a, passed in rows:
                z = sum(p * q for p, q in zip(a, v))
                small = math.exp(-abs(z)) / (1 + math.exp(-abs(z)))
                large = 1 / (1 + math.exp(-abs(z)))
                p = large if z > 0 else small
                fail = small if z > 0 else large
                miss = -fail if passed else p
                for i in range(d + 1):
                    g[i] += miss * a[i]
                    for j in range(d + 1):
                        H[i][j] += small * large * a[i] * a[j]
            jump = solve(H, g)
            old = loss(v)
            while loss([p - q for p, q in zip(v, jump)]) > old + 1e-6:
                jump = [q / 2 for q in jump]
            v = [p - q for p, q in zip(v, jump)]
            values.append(loss(v))
        print(" ".join("%.9f" % q for q in values))
        print(" ".join("%.9f" % q for q in v))


main()
