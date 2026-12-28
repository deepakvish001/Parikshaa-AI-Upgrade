import math
import sys
import numpy as np


def loss_and_blame(X, Y, W, U, b, V, c):
    X, Y, W, U, b, V, c = (a.tolist() for a in (X, Y, W, U, b, V, c))
    D, H, K = len(W), len(b), len(c)
    count = sum(y >= 0 for row in Y for y in row)
    dW, dU = [[0.0] * H for _ in range(D)], [[0.0] * H for _ in range(H)]
    db, dV, dc = [0.0] * H, [[0.0] * K for _ in range(H)], [0.0] * K
    loss = 0.0
    for words, kinds in zip(X, Y):
        states = [[0.0] * H]
        for x in words:
            old = states[-1]
            states.append([math.tanh(b[j] + sum(x[d] * W[d][j] for d in range(D)) + sum(old[g] * U[g][j] for g in range(H))) for j in range(H)])
        later = [0.0] * H
        for t in range(len(words) - 1, -1, -1):
            h, old, blame = states[t + 1], states[t], later
            if kinds[t] >= 0:
                z = [c[k] + sum(h[j] * V[j][k] for j in range(H)) for k in range(K)]
                top = max(z)
                e = [math.exp(v - top) for v in z]
                total = sum(e)
                loss += top + math.log(total) - z[kinds[t]]
                push = [(e[k] / total - (k == kinds[t])) / count for k in range(K)]
                for k in range(K):
                    dc[k] += push[k]
                    for j in range(H):
                        dV[j][k] += h[j] * push[k]
                blame = [later[j] + sum(V[j][k] * push[k] for k in range(K)) for j in range(H)]
            inner = [blame[j] * (1 - h[j] ** 2) for j in range(H)]
            for j in range(H):
                db[j] += inner[j]
                for d in range(D):
                    dW[d][j] += words[t][d] * inner[j]
                for g in range(H):
                    dU[g][j] += old[g] * inner[j]
            later = [sum(U[g][j] * inner[j] for j in range(H)) for g in range(H)]
    return loss / count, dW, dU, db, dV, dc


def main():
    data = sys.stdin.read().split()
    at = 0

    def take(*shape, kind=np.float64):
        nonlocal at
        size = int(np.prod(shape))
        part = np.array(data[at:at + size], dtype=kind).reshape(shape)
        at += size
        return part

    for _ in range(int(take(1)[0])):
        N, T, D, H, K = (int(v) for v in take(5))
        X = take(N, T, D)
        Y = take(N, T, kind=np.int64)
        W, U, b = take(D, H), take(H, H), take(H)
        V, c = take(H, K), take(K)
        loss, *grads = loss_and_blame(X, Y, W, U, b, V, c)
        print("%.6f" % loss)
        for grad in grads:
            for row in np.atleast_2d(grad):
                print(" ".join("%.6f" % v for v in row))


main()
