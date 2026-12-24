import sys


def best_season(n, comedy, drama):
    off, com, dra = 0, 0, 0
    for i in range(n):
        off, com, dra = max(off, com, dra), comedy[i] + max(off, dra), drama[i] + max(off, com)  # viz: night
    return max(off, com, dra)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(best_season(n, data[1:n + 1], data[n + 1:]))


main()
