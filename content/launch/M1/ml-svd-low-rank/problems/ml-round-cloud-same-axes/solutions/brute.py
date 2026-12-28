import sys


def inverse(M):
    d = len(M)
    R = [list(M[i]) + [float(i == j) for j in range(d)] for i in range(d)]
    for c in range(d):
        p = max(range(c, d), key=lambda r: abs(R[r][c]))
        R[c], R[p] = R[p], R[c]
        f = R[c][c]
        R[c] = [v / f for v in R[c]]
        for r in range(d):
            if r != c and R[r][c] != 0:
                g = R[r][c]
                R[r] = [a - g * b for a, b in zip(R[r], R[c])]
    return [r[d:] for r in R]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        eps = float(data[at + 3])
        at += 4
        rows = []
        for _ in range(n + q):
            rows.append([float(v) for v in data[at:at + d]])
            at += d
        X, Z = rows[:n], rows[n:]
        mu = [sum(r[j] for r in X) / n for j in range(d)]
        root = [[sum((r[a] - mu[a]) * (r[b] - mu[b]) for r in X) / n + (eps if a == b else 0.0) for b in range(d)] for a in range(d)]
        W = [[float(a == b) for b in range(d)] for a in range(d)]
        # root goes to the square root of M, W to its inverse
        for _ in range(60):
            ri, wi = inverse(root), inverse(W)
            new = [[(W[a][b] + ri[a][b]) / 2 for b in range(d)] for a in range(d)]
            root = [[(root[a][b] + wi[a][b]) / 2 for b in range(d)] for a in range(d)]
            move = max(abs(new[a][b] - W[a][b]) for a in range(d) for b in range(d))
            W = new
            if move < 1e-14:
                break
        for z in Z:
            print(" ".join("%.6f" % sum((z[a] - mu[a]) * W[a][b] for a in range(d)) for b in range(d)))


main()
