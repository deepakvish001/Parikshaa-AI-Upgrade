import sys
import numpy as np


def next_word(scores, temperature, k, u):
    if temperature == 0:
        return int(np.argmax(scores)), 1.0
    kept = np.sort(np.argsort(-scores, kind="stable")[:k])
    z = scores[kept] / temperature
    z = z - z.max()
    p = np.exp(z)
    p = p / np.exp((scores - scores.max()) / temperature).sum()
    place = min(int(np.searchsorted(np.cumsum(p), u, side="right")), k - 1)
    return int(kept[place]), float(p[place])


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        temperature, u = float(data[at + 2]), float(data[at + 3])
        at += 4
        scores = np.array(data[at:at + n], dtype=np.float64)
        at += n
        word, chance = next_word(scores, temperature, k, u)
        print("%d %.6f" % (word, chance))


main()
