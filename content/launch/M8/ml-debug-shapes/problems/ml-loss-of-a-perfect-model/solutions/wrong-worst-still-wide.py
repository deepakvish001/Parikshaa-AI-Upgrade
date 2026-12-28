import sys
import numpy as np


def price_loss(x, w, b, truth):
    guess = (x @ w + b).reshape(-1)
    miss = guess - truth
    loss = np.mean(miss ** 2)
    worst = np.max(np.abs(x @ w + b - truth))
    return loss, worst


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, b = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        x = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        w = np.array(data[at:at + k], dtype=np.float64).reshape(k, 1)
        at += k
        truth = np.array(data[at:at + n], dtype=np.float64)
        at += n
        loss, worst = price_loss(x, w, b, truth)
        print("%.8f %.8f" % (loss, worst))


main()
