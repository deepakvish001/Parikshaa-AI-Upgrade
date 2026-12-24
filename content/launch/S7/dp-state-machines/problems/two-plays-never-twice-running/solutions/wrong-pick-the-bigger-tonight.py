import sys


def best_season(n, comedy, drama):
    total, last = 0, 0
    for i in range(n):
        a = comedy[i] if last != 1 else -1
        b = drama[i] if last != 2 else -1
        last = 1 if a >= b else 2
        total += max(a, b)
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(best_season(n, data[1:n + 1], data[n + 1:]))


main()
