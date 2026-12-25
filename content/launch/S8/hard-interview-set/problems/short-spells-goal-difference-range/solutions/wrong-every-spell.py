import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, low, high = data[:4]
    d = data[4:]
    found = 0
    for i in range(n):
        total = 0
        for j in range(i, min(n, i + k)):
            total += d[j]
            if low <= total <= high:
                found += 1
    print(found)


main()
