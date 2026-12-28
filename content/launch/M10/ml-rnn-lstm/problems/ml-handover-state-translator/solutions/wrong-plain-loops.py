import sys
import math


def reader():
    data = iter(sys.stdin.read().split())

    def table(rows, cols, kind=float):
        return [[kind(next(data)) for _ in range(cols)] for _ in range(rows)]

    return table


def step(e, h, W, U, b):
    return [math.tanh(b[j] + sum(e[d] * W[d][j] for d in range(len(e))) + sum(h[g] * U[g][j] for g in range(len(h)))) for j in range(len(h))]


table = reader()
for _ in range(table(1, 1, int)[0][0]):
    N, S, M, H = table(1, 4, int)[0]
    P, D, K, G, go = table(1, 5, int)[0]
    src_len, tgt_len = table(2, N, int)
    src, tgt, truth = table(N, S, int), table(N, M, int), table(N, M, int)
    E1, W1, U1, b1 = table(P, D), table(D, H), table(H, H), table(1, H)[0]
    E2, W2, U2, b2 = table(K, G), table(G, H), table(H, H), table(1, H)[0]
    V, c = table(H, K), table(1, K)[0]
    total, lines = 0.0, []
    for i in range(N):
        h = [0.0] * H
        for word in src[i][:src_len[i]]:
            h = step(E1[word], h, W1, U1, b1)
        picks = []
        for j in range(tgt_len[i]):
            if j == 0:
                word = go
            elif truth[i][j]:
                word = tgt[i][j - 1]
            else:
                word = picks[-1]
            h = step(E2[word], h, W2, U2, b2)
            z = [c[k] + sum(h[g] * V[g][k] for g in range(H)) for k in range(K)]
            top = max(z)
            picks.append(z.index(top))
            total += top + math.log(sum(math.exp(v - top) for v in z)) - z[tgt[i][j]]
        lines.append(picks + [-1] * (M - len(picks)))
    print("%.6f" % (total / sum(tgt_len)))
    for picks in lines:
        print(*picks)
