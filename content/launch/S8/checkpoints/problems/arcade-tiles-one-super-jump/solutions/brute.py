import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    p = data[2:]
    low = -10**18
    free = [low] * n
    used = [low] * n
    free[0] = p[0]
    for i in range(1, n):
        for j in range(i):
            if i - j <= k:
                free[i] = max(free[i], free[j] + p[i])
                used[i] = max(used[i], used[j] + p[i])
            used[i] = max(used[i], free[j] + p[i])
    print(max(free[-1], used[-1]))


main()
