import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, a = data[0], data[1:]
    M = 998244353
    inv = [0] + [pow(i, M - 2, M) for i in range(1, n + 1)]
    answer = 0
    for j in range(n):
        for k in range(n):
            times = 0
            for i in range(n):
                x, y, z = sorted((i, j, k))
                gaps = [g for g in (y - x, z - y, n - z + x)]
                if x == y == z:
                    times += 1
                elif x == y or y == z:
                    d = gaps[0] + gaps[1]
                    times += inv[d + 1] + inv[n - d + 1] - inv[n]
                else:
                    times += sum(inv[n - g + 1] for g in gaps) - 2 * inv[n]
            answer += times * a[j] * a[k]
    print(answer % M)


main()
