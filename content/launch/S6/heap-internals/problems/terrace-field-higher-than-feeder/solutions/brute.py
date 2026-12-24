import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, height = data[0], data[1:]
    bad = []
    for p in range(1, n + 1):
        for child in (2 * p, 2 * p + 1):
            if child <= n and height[child - 1] > height[p - 1]:
                bad.append(child)
    print(min(bad) if bad else 0)


main()
