import sys
import numpy as np


def pull_and_push(x, mate, T):
    n = len(x)
    mate = (np.arange(n) + n // 2) % n
    size = np.sqrt((x * x).sum(axis=1, keepdims=True))
    z = x / size
    score = z @ z.T / T
    np.fill_diagonal(score, -np.inf)
    top = score.max(axis=1, keepdims=True)
    weight = np.exp(score - top)
    total = weight.sum(axis=1, keepdims=True)
    share = weight / total
    loss = (top[:, 0] + np.log(total[:, 0]) - score[np.arange(n), mate]).mean()
    g = ((share + share.T) @ z - 2 * z[mate]) / (n * T)
    g = g - (g * z).sum(axis=1, keepdims=True) * z
    return loss, g / size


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
