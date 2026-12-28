import sys
import math
import numpy as np


def pull_and_push(x, mate, T):
    x, mate = x.tolist(), mate.tolist()
    n, d = len(x), len(x[0])
    size = [math.sqrt(sum(v * v for v in r)) for r in x]
    z = [[v / s for v in r] for r, s in zip(x, size)]
    loss = 0.0
    share = []
    for i in range(n):
        score = [sum(a * b for a, b in zip(z[i], z[j])) / T for j in range(n)]
        top = max(score[j] for j in range(n) if j != i)
        weight = [math.exp(s - top) if j != i else 0.0 for j, s in enumerate(score)]
        total = sum(weight)
        share.append([w / total for w in weight])
        loss += top + math.log(total) - score[mate[i]]
    grad = []
    for a in range(n):
        g = [-2 * v for v in z[mate[a]]]
        for j in range(n):
            w = share[a][j] + share[j][a]
            for c in range(d):
                g[c] += w * z[j][c]
        along = sum(u * v for u, v in zip(g, z[a]))
        grad.append([(u - along * v) / (size[a] * n * T) for u, v in zip(g, z[a])])
    return loss / n, np.array(grad)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, T = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        mate = np.array(data[at:at + n], dtype=np.int64)
        at += n
        x = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        loss, grad = pull_and_push(x, mate, T)
        print("%.6f" % loss)
        for row in np.asarray(grad).tolist():
            print(" ".join("%.6f" % v for v in row))


main()
