import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    towers = [data[1 + 3 * i:4 + 3 * i] for i in range(n)]
    left = min(x - r for x, y, r in towers)
    right = max(x + r for x, y, r in towers)
    down = min(y - r for x, y, r in towers)
    up = max(y + r for x, y, r in towers)
    total = 0
    for px in range(left, right + 1):
        for py in range(down, up + 1):
            good = 0
            for x, y, r in towers:
                if abs(px - x) + abs(py - y) <= r:
                    good += 1
            if good >= n - 1:
                total += 1
    print(total)


main()
