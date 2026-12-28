import sys
import math


def silu(x):
    if x < -700:
        return 0.0
    return x / (1 + math.exp(-x))


def softplus(x):
    return x + math.log1p(math.exp(-x)) if x > 0 else math.log1p(math.exp(x))


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(rows, width):
        nonlocal at
        out = [[float(x) for x in data[at + i * width:at + i * width + width]] for i in range(rows)]
        at += rows * width
        return out

    for _ in range(int(data[0])):
        D, E, N, K, Q, P = (int(x) for x in data[at:at + 6])
        at += 6
        lengths = [int(x) for x in data[at:at + P]]
        at += P
        Win, F, f = take(D, 2 * E), take(E, K), take(1, E)[0]
        Wx, Wd, w = take(E, Q + 2 * N), take(Q, E), take(1, E)[0]
        G, s, Wout = take(E, N), take(1, E)[0], take(E, D)
        X = take(sum(lengths), D)
        rate = [[-math.exp(g) for g in row] for row in G]
        ends, total = {}, 0
        for size in lengths:
            total += size
            ends[total - 1] = size
        h = [[0.0] * N for _ in range(E)]
        main_rows = []
        steps = 0.0
        for t, row in enumerate(X):
            both = [sum(row[d] * Win[d][e] for d in range(D)) for e in range(2 * E)]
            main_rows.append(both[:E])
            x = []
            for e in range(E):
                mix = f[e]
                for j in range(K):
                    when = t - K + 1 + j
                    if when >= 0:
                        mix += F[e][j] * main_rows[when][e]
                x.append(silu(mix))
            picks = [sum(x[e] * Wx[e][i] for e in range(E)) for i in range(Q + 2 * N)]
            out = [0.0] * D
            for e in range(E):
                step = softplus(w[e] + sum(picks[i] * Wd[i][e] for i in range(Q)))
                steps += step
                y = s[e] * x[e]
                for n in range(N):
                    h[e][n] = math.exp(step * rate[e][n]) * h[e][n] + step * picks[Q + n] * x[e]
                    y += picks[Q + N + n] * h[e][n]
                y *= silu(both[E + e])
                for d in range(D):
                    out[d] += y * Wout[e][d]
            if t in ends:
                size = math.sqrt(sum(c * c for cells in h for c in cells))
                print(" ".join("%.8f" % v for v in [steps / (ends[t] * E), size] + out))
                steps = 0.0


main()
