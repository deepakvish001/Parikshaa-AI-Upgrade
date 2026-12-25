import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    points = data[1:1 + data[0]]
    seen = {}
    for x in points:
        seen[x] = seen.get(x, 0) + 1
    order = []
    for value in range(-100000, 100001):
        order.extend([value] * seen.get(value, 0))
    print(*order)
    print(*points)


main()
