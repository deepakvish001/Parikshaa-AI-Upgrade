import sys
import math


def next_word(scores, temperature, k, u):
    ranked = sorted((-s, i) for i, s in enumerate(scores))
    if temperature == 0:
        return ranked[0][1], 1.0
    top = -ranked[0][0]
    kept = sorted(i for _, i in ranked[:k])
    weight = {i: math.exp((scores[i] - top) / temperature) for i in kept}
    total = math.fsum(weight.values())
    run = 0.0
    for i in kept:
        run += weight[i]
        if run > u * total:
            return i, weight[i] / total
    return kept[-1], weight[kept[-1]] / total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        temperature, u = float(data[at + 2]), float(data[at + 3])
        at += 4
        scores = [float(x) for x in data[at:at + n]]
        at += n
        word, chance = next_word(scores, temperature, k, u)
        print("%d %.6f" % (word, chance))


main()
