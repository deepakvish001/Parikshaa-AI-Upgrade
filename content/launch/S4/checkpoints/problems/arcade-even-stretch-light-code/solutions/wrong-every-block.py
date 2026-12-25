import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    a = data[2:]
    total = 0
    for start in range(n):
        value = 0
        for end in range(start, n):
            value ^= a[end]
            if value == k and (end - start + 1) % 2 == 0:
                total += 1
    print(total)


main()
