import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    a, g = data[2:2 + n], data[2 + n:2 + 2 * n]
    gaps = []
    for i in range(n):
        for j in range(i + 1, n):
            if g[i] != g[j]:
                gaps.append(abs(a[i] - a[j]))
    gaps.sort()
    print(gaps[k - 1] if k <= len(gaps) else -1)


main()
