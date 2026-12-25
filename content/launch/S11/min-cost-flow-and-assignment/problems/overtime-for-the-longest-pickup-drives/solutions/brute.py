import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    t = [data[2 + i * n: 2 + (i + 1) * n] for i in range(n)]
    from itertools import permutations

    best = 10**9
    for plan in permutations(range(n)):
        drives = sorted((t[i][plan[i]] for i in range(n)), reverse=True)
        best = min(best, sum(drives[:k]))
    print(best)


main()
