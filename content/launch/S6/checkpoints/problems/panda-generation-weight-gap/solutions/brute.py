import sys


def main():
    d = sys.stdin.read().split()
    n = int(d[0])
    w = [0] + [int(x) for x in d[1:n + 1]]
    up = [0, 0] + [int(x) for x in d[n + 1:]]
    gen = [0] * (n + 1)
    for i in range(1, n + 1):
        at, g = i, 1
        while at != 1:
            at, g = up[at], g + 1
        gen[i] = g
    best = (-1, 0)
    for g in range(1, max(gen) + 1):
        group = [w[i] for i in range(1, n + 1) if gen[i] == g]
        gap = max(group) - min(group)
        if gap > best[0]:
            best = (gap, g)
    print(best[1], best[0])


main()
