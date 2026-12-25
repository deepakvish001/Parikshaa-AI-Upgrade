import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, p, q = data[:3]
    a = data[3:]
    found = 0
    for start in range(n):
        total = 0
        for end in range(start, n):
            total += a[end]
            if total * q == p * (end - start + 1):
                found += 1
    print(found)


main()
