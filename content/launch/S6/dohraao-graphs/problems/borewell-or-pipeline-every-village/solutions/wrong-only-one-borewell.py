import sys


def cheapest_water(n, wells, pipes):
    links = [(c, u, v) for u, v, c in pipes]
    first = min(range(n), key=lambda i: wells[i])
    links += [(wells[first], 0, first + 1)]
    links += [(10**7 + wells[i], 0, i + 1) for i in range(n)]
    links.sort()
    parent = list(range(n + 1))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    total = 0
    for c, u, v in links:
        a, b = find(u), find(v)
        if a != b:
            parent[a] = b
            total += c % 10**7  # viz: take
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    wells = data[2:2 + n]
    pipes = [data[2 + n + 3 * i:5 + n + 3 * i] for i in range(m)]
    print(cheapest_water(n, wells, pipes))


main()
