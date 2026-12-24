import sys


def heavy_bags(n, limit, parent, weight):
    # parent[i] is the bag around bag i (i >= 2); weight[i] for i = 1..n.
    total = weight[:]
    for bag in range(2, n + 1):
        total[parent[bag]] += total[bag]  # viz: add
    return sum(1 for t in total[1:] if t > limit)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit = data[0], data[1]
    weight = [0] + data[2:2 + n]
    parent = [0, 0] + data[2 + n:]
    print(heavy_bags(n, limit, parent, weight))


main()
