import sys
import numpy as np


def split_error(guesses, scale):
    noise = scale.var(axis=0).mean()
    middle = guesses.mean(axis=1)
    bias = ((middle - scale.mean(axis=0)) ** 2).mean(axis=1)
    B = guesses.shape[1]
    spread = guesses.var(axis=1).mean(axis=1) * B / max(1, B - 1)
    total = bias + spread + noise
    best = 1 + int(np.argmax(total <= total.min() + 1e-6))
    return noise, np.column_stack((bias, spread, total)), best


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        K, B, R, n = (int(v) for v in data[at:at + 4])
        at += 4
        guesses = np.array(data[at:at + K * B * n], dtype=np.float64).reshape(K, B, n)
        at += K * B * n
        scale = np.array(data[at:at + R * n], dtype=np.float64).reshape(R, n)
        at += R * n
        noise, table, best = split_error(guesses, scale)
        print("%.6f %d" % (noise, best))
        for row in table:
            print("%.6f %.6f %.6f" % tuple(row))


main()
