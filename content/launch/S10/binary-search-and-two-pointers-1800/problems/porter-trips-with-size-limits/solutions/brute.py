import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, a, b = data[:4]
    w = data[4:]
    for limit in range(1, sum(w) + 1):
        f = [0] + [10**9] * n
        for i in range(1, n + 1):
            total = 0
            for size in range(1, min(i, b) + 1):
                total += w[i - size]
                if total > limit:
                    break
                if size >= a:
                    f[i] = min(f[i], f[i - size] + 1)
        if f[n] <= k:
            print(limit)
            return
    print(-1)


main()
