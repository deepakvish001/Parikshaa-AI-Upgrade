import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    a = data[1:]
    total = 0
    for l in range(len(a)):
        value = 0
        for r in range(l, len(a)):
            value |= a[r]
            if value == r - l + 1:
                total += 1
    print(total)


main()
