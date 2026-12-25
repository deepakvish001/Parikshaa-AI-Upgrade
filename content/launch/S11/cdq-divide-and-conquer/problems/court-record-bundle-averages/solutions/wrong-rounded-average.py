import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K, P, Q = data[:4]
    total = 0
    for i in range(n):
        a = b = 0
        for j in range(i, n):
            a += data[4 + 2 * j]
            b += data[5 + 2 * j]
            length = j - i + 1
            if length >= K and round(a / length) >= P and round(b / length) >= Q:
                total += 1
    print(total)


main()
