import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L, k = data[0], data[1], data[2]
    a = data[3:]
    walks = []
    for i in range(n):
        for j in range(i + 1, n):
            d = (a[i] - a[j]) % L
            walks.append(min(d, L - d))
    walks.sort()
    print(walks[k - 1])


main()
