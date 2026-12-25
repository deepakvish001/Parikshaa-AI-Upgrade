import sys


def main():
    data = sys.stdin.read().split()
    a = data[1:]
    n = len(a)
    f = [[0] * (n + 1) for _ in range(n + 1)]
    for length in range(1, n + 1):
        for i in range(n - length + 1):
            j = i + length
            if all(x == a[i] for x in a[i:j]):
                f[i][j] = length * length
                continue
            best = max(f[i][s] + f[s][j] for s in range(i + 1, j))
            if a[i] == a[j - 1]:
                left = 1
                while a[i + left] == a[i]:
                    left += 1
                right = 1
                while a[j - 1 - right] == a[i]:
                    right += 1
                best = max(best, f[i + left][j - right] + (left + right) ** 2)
            f[i][j] = best
    print(f[0][n])


main()
