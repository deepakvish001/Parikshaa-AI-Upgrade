import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit, a, b = data[:4]
    small = sorted(data[i + 1] for i in range(4, len(data), 2) if data[i] == 1)
    big = sorted(data[i + 1] for i in range(4, len(data), 2) if data[i] == 2)
    best = (0, 0)
    for i in range(len(small) + 1):
        for j in range(len(big) + 1):
            if i * a + j * b > limit:
                break
            minute = penalty = 0
            for length in [a] * i + [b] * j:
                minute += length
                penalty += minute
            penalty += 20 * (sum(small[:i]) + sum(big[:j]))
            if (-(i + j), penalty) < (-best[0], best[1]):
                best = (i + j, penalty)
    print(*best)


main()
