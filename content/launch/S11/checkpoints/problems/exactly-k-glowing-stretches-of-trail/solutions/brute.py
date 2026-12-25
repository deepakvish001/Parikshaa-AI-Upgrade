import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, a, b = data[:4]
    v = data[4:]
    none = -10**18
    best = [[none] * (k + 1) for _ in range(n + 1)]
    for i in range(n + 1):
        best[i][0] = 0
    for i in range(1, n + 1):
        for c in range(1, k + 1):
            top = best[i - 1][c]
            total = 0
            for length in range(1, min(b, i) + 1):
                total += v[i - length]
                if length >= a:
                    j = i - length
                    base = best[j - 1][c - 1] if j else (0 if c == 1 else none)
                    if base > none and base + total > top:
                        top = base + total
            best[i][c] = top
    print(best[n][k] if best[n][k] > none else "IMPOSSIBLE")


main()
