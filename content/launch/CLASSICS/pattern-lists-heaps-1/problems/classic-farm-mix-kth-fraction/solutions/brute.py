import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, a = data[0], data[1], data[2:]
    pairs = [(a[i] / a[j], a[i], a[j]) for i in range(n) for j in range(i + 1, n)]
    pairs.sort()
    print(pairs[k - 1][1], pairs[k - 1][2])


main()
