import sys


def train_in_slices(w, grads, lr, b1, b2, eps, clip):
    steps, sheds, size = len(grads), len(grads[0]), len(w)
    w = list(w)
    m = [0.0] * size
    v = [0.0] * size
    lengths = []
    for k in range(1, steps + 1):
        g = []
        for i in range(size):
            total = 0.0
            for p in range(sheds):
                total += grads[k - 1][p][i]
            g.append(total / sheds)
        length = math.sqrt(sum(x * x for x in g))
        lengths.append(length)
        if length > clip:
            g = [x * clip / length for x in g]
        for i in range(size):
            m[i] = b1 * m[i] + (1 - b1) * g[i]
            v[i] = b2 * v[i] + (1 - b2) * g[i] * g[i]
            w[i] -= lr * (m[i] / (1 - b1 ** k)) / (math.sqrt(v[i] / (1 - b2 ** k)) + eps)
    own = [0] * sheds
    for i in range(size):
        own[i % sheds] += 1
    sent = []
    for p in range(sheds):
        total = 0
        for q in range(sheds):
            if q != p:
                total += own[q] + 1 + own[p]
        sent.append(total)
    return w, lengths, [2 * x for x in own], sent


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        K, P, N = int(data[at]), int(data[at + 1]), int(data[at + 2])
        lr, b1, b2, eps, clip = [float(x) for x in data[at + 3:at + 8]]
        at += 8
        w = [float(x) for x in data[at:at + N]]
        at += N
        grads = []
        for _ in range(K):
            step = []
            for _ in range(P):
                step.append([float(x) for x in data[at:at + N]])
                at += N
            grads.append(step)
        w, lengths, kept, sent = train_in_slices(w, grads, lr, b1, b2, eps, clip)
        print(" ".join("%.6f" % x for x in w))
        print(" ".join("%.6f" % x for x in lengths))
        for a, b in zip(kept, sent):
            print(a, b)


import math
main()
