import sys


def tall(start, left, right):
    levels, row = 0, [start] if start else []
    while row:
        levels += 1
        row = [v for u in row for v in (left[u], right[u]) if v]
    return levels


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    left = [0] + [int(x) for x in data[1:2 * n + 1:2]]
    right = [0] + [int(x) for x in data[2:2 * n + 2:2]]
    u = 1
    while True:
        a, b = tall(left[u], left, right), tall(right[u], left, right)
        if a == b:
            break
        u = left[u] if a > b else right[u]
    print(u, tall(1, left, right) - 1)


main()
