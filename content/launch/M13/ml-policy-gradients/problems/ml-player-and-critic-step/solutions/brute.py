import sys
import math


def chances(row):
    top = max(row)
    e = [math.exp(z - top) for z in row]
    total = math.fsum(e)
    return [x / total for x in e]


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = [[float(v) for v in data[at + i * cols:at + (i + 1) * cols]] for i in range(rows)]
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        S, A, d, m, start = (int(v) for v in data[at:at + 5])
        alpha, beta, gamma = (float(v) for v in data[at + 5:at + 8])
        at += 8
        X = table(S, d)
        nxt = table(S, A)
        rew = table(S, A)
        theta = table(d, A)
        w = table(1, d)[0]
        u = table(1, m)[0]
        s, k, ended = start, 0, 0
        for number in u:
            x = X[s]
            p = chances([sum(x[i] * theta[i][j] for i in range(d)) for j in range(A)])
            a, run = 0, p[0]
            while run <= number and a < A - 1:
                a += 1
                run += p[a]
            after = int(nxt[s][a])
            here = sum(x[i] * w[i] for i in range(d))
            there = 0.0 if after < 0 else sum(X[after][i] * w[i] for i in range(d))
            surprise = rew[s][a] + gamma * there - here
            for i in range(d):
                w[i] += beta * surprise * x[i]
                for j in range(A):
                    slope = x[i] * ((1.0 if j == a else 0.0) - p[j])
                    theta[i][j] += alpha * gamma ** k * surprise * slope
            if after < 0:
                s, k, ended = start, 0, ended + 1
            else:
                s, k = after, k + 1
        print(ended)
        print(" ".join("%.6f" % v for row in theta for v in row))
        print(" ".join("%.6f" % v for v in w))


main()
