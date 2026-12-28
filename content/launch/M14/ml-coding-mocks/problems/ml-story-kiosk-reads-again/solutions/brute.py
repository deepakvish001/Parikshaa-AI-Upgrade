import sys


NAMES = ["tables", "looks", "wide", "guess"]


def turn(parts, first, last, L, d, s, f, v):
    for sees in range(first, last + 1):
        parts[0] += L * (d * d + d * s + d * s + d * d)
        parts[1] += L * 2 * d * sees
        parts[2] += L * (d * f + f * d)
    parts[3] += d * v


def main():
    data = [int(w) for w in sys.stdin.read().split()]
    for i in range(data[0]):
        L, d, h, g, f, v, size, p, T = data[1 + 9 * i:10 + 9 * i]
        s = d // h * g
        kept, again = [0] * 4, [0] * 4
        memory = 0
        for k in range(T):
            words = p + k
            first = 1 if k == 0 else words
            turn(kept, first, words, L, d, s, f, v)
            memory += (words - first + 1) * L * (s + s) * size
            turn(again, 1, words, L, d, s, f, v)
        print(sum(kept), sum(again), memory, NAMES[kept.index(max(kept))], NAMES[again.index(max(again))])


main()
