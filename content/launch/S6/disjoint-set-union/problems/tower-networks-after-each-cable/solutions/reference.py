import sys


def root(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def network_counts(n, cables):
    # cables is a list of (a, b). Return the number of networks after each cable.
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    groups = n
    counts = []
    for a, b in cables:
        ra, rb = root(parent, a), root(parent, b)
        if ra != rb:
            if size[ra] < size[rb]:
                ra, rb = rb, ra
            parent[rb] = ra
            size[ra] += size[rb]
            groups -= 1
        counts.append(groups)  # viz: cable
    return counts


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    cables = [(int(data[i]), int(data[i + 1])) for i in range(2, 2 + 2 * m, 2)]
    print(*network_counts(n, cables), sep="\n")


main()
