import sys
import math


def reader():
    data = iter(sys.stdin.read().split())

    def table(rows, cols, kind=float):
        return [[kind(next(data)) for _ in range(cols)] for _ in range(rows)]

    return table


table = reader()
for _ in range(table(1, 1, int)[0][0]):
    N, T, D, H = table(1, 4, int)[0]
    mask = table(N, T, int)
    X = table(N, T * D)
    W, U, b = table(D, H), table(H, H), table(1, H)[0]
    for i in range(N):
        state, total, words = [0.0] * H, [0.0] * H, 0
        for t in range(T):
            if not mask[i][t]:
                continue
            x = X[i][t * D:t * D + D]
            state = [math.tanh(b[j] + sum(x[d] * W[d][j] for d in range(D)) + sum(state[g] * U[g][j] for g in range(H))) for j in range(H)]
            total = [p + q for p, q in zip(total, state)]
            words += 1
        mean = [p / words if words else 0.0 for p in total]
        print(" ".join("%.6f" % v for v in state + mean))
