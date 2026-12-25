import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d, a = data[0], data[1], data[2:]
    best = [1] * n
    for i in range(n):
        for j in range(i):
            if a[i] - a[j] == d and best[j] + 1 > best[i]:
                best[i] = best[j] + 1
    print(max(best))


main()
