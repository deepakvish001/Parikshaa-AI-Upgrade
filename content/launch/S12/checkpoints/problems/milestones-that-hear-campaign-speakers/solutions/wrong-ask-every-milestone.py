import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, length = data[0], data[1]
    total = 0
    for post in range(length + 1):
        for i in range(n):
            x, y, r = data[2 + 3 * i: 5 + 3 * i]
            if (post - x) ** 2 + y * y <= r * r:
                total += 1
                break
    print(total)


main()
