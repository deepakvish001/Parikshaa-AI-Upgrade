import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    pairs = [(data[i], data[i + 1]) for i in range(1, len(data), 2)]
    parent = {1: 0}
    while len(parent) < n:
        for a, b in pairs:
            if a in parent and b not in parent:
                parent[b] = a
            elif b in parent and a not in parent:
                parent[a] = b
    print(*[parent[i] for i in range(1, n + 1)])


main()
