import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    free = [0] + data[2:n + 2]
    up = [0, 0] + data[n + 2:2 * n + 1]
    tonnes = [0, 0] + data[2 * n + 1:]
    total, used = 0, 0
    for i in sorted(range(2, n + 1), key=lambda x: -tonnes[x]):
        if used < k and free[i] and free[up[i]]:
            free[i] -= 1
            free[up[i]] -= 1
            used += 1
            total += tonnes[i]
    print(total if used == k else -1)


main()
