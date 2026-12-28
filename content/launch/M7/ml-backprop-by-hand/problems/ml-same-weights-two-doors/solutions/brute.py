import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = []
        for _ in range(rows):
            out.append([float(v) for v in data[at:at + cols]])
            at += cols
        return out

    for _ in range(int(data[0])):
        n, d, m = (int(v) for v in data[at:at + 3])
        at += 3
        A, B, W = table(n, d), table(n, d), table(d, m)
        b, pull = table(1, m)[0], table(1, n)[0]
        loss = 0.0
        dW = [[0.0] * m for _ in range(d)]
        db = [0.0] * m
        for r in range(n):
            for j in range(m):
                zu = zv = b[j]
                for i in range(d):
                    zu += A[r][i] * W[i][j]
                    zv += B[r][i] * W[i][j]
                u, v = math.tanh(zu), math.tanh(zv)
                loss += pull[r] * (u - v) ** 2 / n
                # the difference u - v moves by (slope at zu) * a - (slope at zv) * b
                for i in range(d):
                    moved = (1 - u * u) * A[r][i] - (1 - v * v) * B[r][i]
                    dW[i][j] += pull[r] * 2 * (u - v) * moved / n
                db[j] += pull[r] * 2 * (u - v) * ((1 - u * u) - (1 - v * v)) / n
        print("%.6f" % loss)
        for row in dW + [db]:
            print(" ".join("%.6f" % v for v in row))


main()
