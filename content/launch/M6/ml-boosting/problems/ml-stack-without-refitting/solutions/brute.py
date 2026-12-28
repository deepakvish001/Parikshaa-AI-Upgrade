import sys


def solve(A, b):
    m = len(b)
    M = [list(A[i]) + [b[i]] for i in range(m)]
    for i in range(m):
        p = max(range(i, m), key=lambda r: abs(M[r][i]))
        M[i], M[p] = M[p], M[i]
        for r in range(m):
            if r != i and M[r][i] != 0:
                f = M[r][i] / M[i][i]
                for c in range(i, m + 1):
                    M[r][c] -= f * M[i][c]
    return [M[i][m] / M[i][i] for i in range(m)]


def train(X, y, lam):
    d = len(X[0])
    A = [[sum(r[i] * r[j] for r in X) + (lam if i == j else 0) for j in range(d)] for i in range(d)]
    return solve(A, [sum(r[i] * v for r, v in zip(X, y)) for i in range(d)])


def dot(a, b):
    return sum(p * q for p, q in zip(a, b))


def weights(P, y, mu):
    B = len(P[0])
    best = None
    for mask in range(1, 2 ** B):
        S = [b for b in range(B) if mask >> b & 1]
        A = [[dot([r[i] for r in P], [r[j] for r in P]) + (mu if i == j else 0) for j in S] + [1.0] for i in S]
        A.append([1.0] * len(S) + [0.0])
        some = solve(A, [dot([r[i] for r in P], y) for i in S] + [1.0])[:-1]
        if min(some) < 0:
            continue
        w = [0.0] * B
        for b, v in zip(S, some):
            w[b] = v
        cost = sum((v - dot(r, w)) ** 2 for r, v in zip(P, y)) + mu * dot(w, w)
        if best is None or cost < best[0]:
            best = (cost, w)
    return best[1]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, K, B, q = (int(v) for v in data[at:at + 5])
        mu = float(data[at + 5])
        at += 6
        lams = [float(v) for v in data[at:at + B]]
        at += B
        X, y, village = [], [], []
        for _ in range(n):
            X.append([float(v) for v in data[at:at + d]])
            y.append(float(data[at + d]))
            village.append(int(data[at + d + 1]))
            at += d + 2
        P = [[0.0] * B for _ in range(n)]
        for v in range(K):
            out = [i for i in range(n) if village[i] != v]
            for b in range(B):
                beta = train([X[i] for i in out], [y[i] for i in out], lams[b])
                for i in range(n):
                    if village[i] == v:
                        P[i][b] = dot(X[i], beta)
        w = weights(P, y, mu)
        final = [train(X, y, lam) for lam in lams]
        answers = []
        for _ in range(q):
            x = [float(v) for v in data[at:at + d]]
            at += d
            answers.append(sum(a * dot(x, beta) for a, beta in zip(w, final)))
        errors = [(sum((y[i] - P[i][b]) ** 2 for i in range(n)) / n) ** 0.5 for b in range(B)]
        for row in (errors, w, answers):
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
