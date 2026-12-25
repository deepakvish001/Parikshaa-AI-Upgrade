import sys


def common_weight(n, a):
    # a is the list of the n weights. Return (total, pairs).
    count = {}
    for x in a:
        count[x] = count.get(x, 0) + 1
    kinds = sorted(count.items())
    ways = {}
    for i in range(len(kinds)):
        x, cx = kinds[i]
        for j in range(i, len(kinds)):
            y, cy = kinds[j]
            add = cx * (cx - 1) // 2 if i == j else cx * cy
            ways[x + y] = ways.get(x + y, 0) + add  # viz: join
    most, total = min((-c, s) for s, c in ways.items() if c > 0)
    return total, -most


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    print(*common_weight(n, a))


main()
