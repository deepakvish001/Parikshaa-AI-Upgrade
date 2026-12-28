import sys


def read(data, at, rows, cols):
    return [[float(v) for v in data[at + r * cols:at + (r + 1) * cols]] for r in range(rows)], at + rows * cols


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, p, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        X, at = read(data, at + 3, n, p)
        W, at = read(data, at, p, q)
        G, at = read(data, at, n, q)
        dW = [[0.0] * q for _ in range(p)]
        db = [0.0] * q
        dX = [[0.0] * p for _ in range(n)]
        for r in range(n):
            for j in range(q):
                db[j] += G[r][j]
                for i in range(p):
                    dW[i][j] += X[r][i] * G[r][j]
                    dX[r][i] += W[i][j] * G[r][j]
        for row in dW + [db] + dX:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
