import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d, c, k = data[0], data[1], data[2], data[3]
    a = data[4:4 + n]
    worth = []
    for i in range(n):
        for j in range(i + 1, min(n, i + d + 1)):
            worth.append(a[i] + a[j] - c * (j - i))
    worth.sort(reverse=True)
    print(sum(worth[:k]))


main()
