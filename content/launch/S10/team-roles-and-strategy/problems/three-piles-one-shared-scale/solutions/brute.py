import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    sizes = data[:3]
    piles = []
    at = 3
    for size in sizes:
        piles.append([(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(size)])
        at += 2 * size
    a, b, c = sizes
    best = {(0, 0, 0): (0, 0)}
    for i in range(a + 1):
        for j in range(b + 1):
            for k in range(c + 1):
                if (i, j, k) == (0, 0, 0):
                    continue
                options = []
                for p, prev in enumerate(((i - 1, j, k), (i, j - 1, k), (i, j, k - 1))):
                    if min(prev) < 0:
                        continue
                    minutes, w = piles[p][prev[p]]
                    clock, fee = best[prev]
                    options.append((fee + w * (clock + minutes), clock + minutes))
                fee, clock = min(options)
                best[(i, j, k)] = (clock, fee)
    print(best[(a, b, c)][1])


main()
