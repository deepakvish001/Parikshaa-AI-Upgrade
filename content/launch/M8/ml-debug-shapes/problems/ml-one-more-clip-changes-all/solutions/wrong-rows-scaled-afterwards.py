import sys
import numpy as np


def name_language(scores, bar):
    shifted = scores - scores.max(axis=0, keepdims=True)
    powers = np.exp(shifted)
    chances = powers / powers.sum(axis=0, keepdims=True)
    chances = chances / np.maximum(chances.sum(axis=1, keepdims=True), 1e-300)
    calls = chances.argmax(axis=1)
    calls = np.where(chances.max(axis=1) < bar, -1, calls)
    return chances, calls


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, c, bar = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        scores = np.array(data[at:at + n * c], dtype=np.float64).reshape(n, c)
        at += n * c
        chances, calls = name_language(scores, bar)
        for row, call in zip(chances.tolist(), calls.tolist()):
            out.append(" ".join("%.8f" % v for v in row) + " %d" % call)
    print("\n".join(out))


main()
