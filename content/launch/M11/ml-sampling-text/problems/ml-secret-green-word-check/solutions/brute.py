import sys
import math


def look(pairs, a, b, c, m, g):
    seen = set(pairs)
    T = len(seen)
    G = 0
    for x, y in seen:
        if (a * x + b * y + c) % m < g:
            G += 1
    share = g / m
    return T, G, (G - share * T) / math.sqrt(T * share * (1 - share))


def green_check(words, w, a, b, c, m, g):
    pairs = list(zip(words, words[1:]))
    T, G, z = look(pairs, a, b, c, m, g)
    scores = [look(pairs[s:s + w], a, b, c, m, g)[2] for s in range(len(pairs) - w + 1)]
    top = max(scores)
    for s, value in enumerate(scores):
        if value > top - 1e-9:
            return T, G, z, s, value


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, w, a, b, c, m, g = data[at:at + 7]
        at += 7
        words = data[at:at + n]
        at += n
        T, G, z, start, high = green_check(words, w, a, b, c, m, g)
        print("%d %d %.6f %d %.6f" % (T, G, z, start, high))


main()
