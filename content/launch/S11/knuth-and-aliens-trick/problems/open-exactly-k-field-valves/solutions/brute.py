import sys
from itertools import combinations


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    cap = [int(v) for v in data[2 : 2 + n]]
    rest = data[2 + n :]
    pipes = [(int(rest[2 * t]) - 1, t + 1, int(rest[2 * t + 1])) for t in range(n - 1)]
    best = -1
    for chosen in combinations(pipes, k):
        used = [0] * n
        for a, b, _ in chosen:
            used[a] += 1
            used[b] += 1
        if all(u <= c for u, c in zip(used, cap)):
            best = max(best, sum(x for _, _, x in chosen))
    print(best)


main()
