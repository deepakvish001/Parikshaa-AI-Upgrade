import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, start, floor = data[:3]
    delta = data[3:]
    total = 0
    for left in range(n):
        rating = start
        for right in range(left, n):
            rating = max(floor, rating + delta[right])
            if rating > start:
                total += 1
    print(total)


main()
