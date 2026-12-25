import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    items = sorted((data[1 + 3 * i:4 + 3 * i] for i in range(n)), key=lambda p: p[0] + p[1])
    weight = height = 0
    for w, c, h in items:
        if weight <= c:
            weight += w
            height += h
    print(height)


main()
