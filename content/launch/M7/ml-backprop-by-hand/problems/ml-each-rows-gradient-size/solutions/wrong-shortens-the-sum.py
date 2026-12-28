import sys
import numpy as np


def calm_gradient(X, Ws, bs, y, limit):
    inputs, scores = [X], []
    for W, b in zip(Ws, bs):
        scores.append(inputs[-1] @ W + b)
        inputs.append(np.maximum(0, scores[-1]))
    S = scores[-1]
    power = np.exp(S - S.max(axis=1, keepdims=True))
    push = power / power.sum(axis=1, keepdims=True)
    push[np.arange(len(X)), y] -= 1
    pushes = [None] * len(Ws)
    squares = np.zeros(len(X))
    for l in range(len(Ws) - 1, -1, -1):
        pushes[l] = push
        squares += ((inputs[l] ** 2).sum(axis=1) + 1) * (push ** 2).sum(axis=1)
        if l > 0:
            push = (push @ Ws[l].T) * (scores[l - 1] > 0)
    norms = np.sqrt(squares)
    factor = limit / np.maximum(norms, limit)
    dWs, dbs = [], []
    for A, push in zip(inputs, pushes):
        dWs.append(A.T @ push)
        dbs.append(push.sum(axis=0))
    whole = np.sqrt(sum((g ** 2).sum() for g in dWs + dbs))
    f = limit / max(whole, limit)
    dWs, dbs = [g * f for g in dWs], [g * f for g in dbs]
    return norms, dWs, dbs


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        part = np.array(data[at:at + size], dtype=np.float64).reshape(shape)
        at += size
        return part

    for _ in range(int(data[0])):
        n, layers, limit = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        size = [int(v) for v in data[at:at + layers + 1]]
        at += layers + 1
        X = take(n, size[0])
        Ws, bs = [], []
        for l in range(layers):
            Ws.append(take(size[l], size[l + 1]))
            bs.append(take(size[l + 1]))
        y = np.array(data[at:at + n], dtype=np.int64)
        at += n
        norms, dWs, dbs = calm_gradient(X, Ws, bs, y, limit)
        if np.shape(norms) != (n,) or [np.shape(g) for g in dWs] != [W.shape for W in Ws] or [np.shape(g) for g in dbs] != [b.shape for b in bs]:
            print("wrong shape")
            continue
        rows = [norms]
        for dW, db in zip(dWs, dbs):
            rows += [*dW, db]
        for row in rows:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
