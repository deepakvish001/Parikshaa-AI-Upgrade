import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    w = data[2:]
    best = 0
    for i in range(n + 1):
        for j in range(n - i + 1):
            left = sum(w[:i])
            right = sum(w[n - j:])
            if abs(left - right) <= d:
                best = max(best, i + j)
    print(best)


main()
