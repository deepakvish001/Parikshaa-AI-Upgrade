import sys
import math


def restore(x, A, c, share, K, eta, noise):
    D, T = len(c), len(share)
    stops = [j * T // K + (1 if j * T % K else 0) for j in range(K, 0, -1)]
    for i, a in enumerate(stops):
        sa = share[a - 1]
        e = []
        for j in range(D):
            e.append(a / T * c[j] + sum(x[k] * A[k][j] for k in range(D)))
        if i == K - 1:
            return [(x[j] - math.sqrt(1 - sa) * e[j]) / math.sqrt(sa) for j in range(D)]
        sb = share[stops[i + 1] - 1]
        fresh = eta * eta * (1 - sb) / (1 - sa) * (1 - sa / sb)
        # x of day b is x stretched by sqrt(sb / sa), plus a multiple of e, plus fresh noise
        turn = math.sqrt(max(0.0, 1 - sb - fresh)) - math.sqrt(sb * (1 - sa) / sa)
        x = [math.sqrt(sb / sa) * x[j] + turn * e[j] + math.sqrt(fresh) * noise[i][j] for j in range(D)]


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        got = [[float(v) for v in data[at + r * cols:at + (r + 1) * cols]] for r in range(rows)]
        at += rows * cols
        return got

    for _ in range(int(data[0])):
        N, D, T, K = map(int, data[at:at + 4])
        at += 4
        A = table(D, D)
        c = table(1, D)[0]
        share = table(1, T)[0]
        eta = table(1, N)[0]
        x = table(N, D)
        noise = [table(N, D) for _ in range(K)]
        for i in range(N):
            row = restore(x[i], A, c, share, K, eta[i], [z[i] for z in noise])
            print(" ".join("%.6f" % v for v in row))


main()
