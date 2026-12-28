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
        columns = [list(c) for c in zip(*W)]
        for r in range(n):
            front, mess = A[r], B[r]
            for j in range(m):
                column = columns[j]
                u = math.tanh(b[j] + sum(x * w for x, w in zip(front, column)))
                v = math.tanh(b[j] + sum(x * w for x, w in zip(mess, column)))
                loss += pull[r] * (u - v) ** 2 / n
                push = 2 * pull[r] * (u - v) / n
                pu, pv = push * (1 - u * u), push * (1 - v * v)
                for i in range(d):
                    dW[i][j] += pu * front[i] - pv * mess[i]
                db[j] += pu - pv
        print("%.6f" % loss)
        for row in dW + [db]:
            print(" ".join("%.6f" % v for v in row))


main()
