import sys


def root(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def loop_cables(n, cables):
    # cables is a list of (a, b). Return (first wasted cable or -1, number of wasted cables).
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    first, wasted = -1, 0
    for number, (a, b) in enumerate(cables, 1):
        ra, rb = root(parent, a), root(parent, b)
        if ra == rb:
            wasted += 1
            if first == -1:
                first = number
        else:
            if size[ra] < size[rb]:
                ra, rb = rb, ra
            parent[rb] = ra
            size[ra] += size[rb]
        rb = root(parent, b)  # viz: cable
    return first, wasted


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    cables = [(int(data[i]), int(data[i + 1])) for i in range(2, 2 + 2 * m, 2)]
    print(*loop_cables(n, cables))


main()
