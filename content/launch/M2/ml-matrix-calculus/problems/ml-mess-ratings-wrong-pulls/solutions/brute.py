import sys


def loss_and_pulls(X, M, U, V, lam):
    n, m, k = len(U), len(V), len(U[0])
    seen = [(i, j) for i in range(n) for j in range(m) if M[i][j] == 1]
    loss = lam * sum(a * a for row in U + V for a in row)
    GU = [[2 * lam * a for a in row] for row in U]
    GV = [[2 * lam * a for a in row] for row in V]
    for i, j in seen:
        miss = sum(U[i][a] * V[j][a] for a in range(k)) - X[i][j]
        loss += miss * miss / len(seen)
        for a in range(k):
            GU[i][a] += 2 * miss * V[j][a] / len(seen)
            GV[j][a] += 2 * miss * U[i][a] / len(seen)
    return loss, GU, GV


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = [[float(v) for v in data[at + r * cols:at + (r + 1) * cols]] for r in range(rows)]
        at += rows * cols
        return out
    for _ in range(int(data[0])):
        n, m, k = (int(v) for v in data[at:at + 3])
        lam = float(data[at + 3])
        at += 4
        X, M = table(n, m), table(n, m)
        U = table(n, k)
        loss, GU, GV = loss_and_pulls(X, M, U, table(m, k), lam)
        print("%.9f" % loss)
        for row in GU + GV:
            print(" ".join("%.9f" % v for v in row))


main()
