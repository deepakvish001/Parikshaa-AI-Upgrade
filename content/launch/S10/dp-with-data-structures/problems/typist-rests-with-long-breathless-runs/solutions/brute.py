import sys


def main():
    data = sys.stdin.read().split()
    n, limit = int(data[0]), int(data[1])
    length = [int(x) for x in data[2:2 + n]]
    cost = [int(x) for x in data[2 + n:]] + [0]
    inf = 10 ** 30
    best = [0] + [inf] * n
    for i in range(1, n + 1):
        total = 0
        for j in range(i - 1, -1, -1):
            total += length[j]
            if total > limit:
                break
            best[i] = min(best[i], best[j] + cost[i - 1])
    print(best[n] if best[n] < inf else -1)


main()
