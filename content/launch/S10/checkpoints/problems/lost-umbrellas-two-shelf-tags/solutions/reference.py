import sys


def count_placings(m, a, b):
    # Umbrella i goes to shelf a[i] or b[i]. Return the number of ways modulo 1000000007.
    parent = list(range(m + 1))
    shelves = [1] * (m + 1)
    items = [0] * (m + 1)
    selfed = [False] * (m + 1)

    def root(v):
        while parent[v] != v:
            parent[v] = parent[parent[v]]
            v = parent[v]
        return v

    for u, v in zip(a, b):
        x, y = root(u), root(v)
        if x != y:
            if shelves[x] < shelves[y]:
                x, y = y, x
            parent[y] = x
            shelves[x] += shelves[y]
            items[x] += items[y]
            selfed[x] = selfed[x] or selfed[y]
        items[x] += 1  # viz: add
        if u == v:
            selfed[x] = True
    ways = 1
    for v in range(1, m + 1):
        if root(v) != v:
            continue
        if items[v] > shelves[v]:
            return 0
        if items[v] < shelves[v]:
            ways = ways * shelves[v] % 1000000007
        elif not selfed[v]:
            ways = ways * 2 % 1000000007
    return ways


def main():
    data = sys.stdin.read().split()
    m, n = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + 2 * n:2]]
    b = [int(v) for v in data[3:2 + 2 * n:2]]
    print(count_placings(m, a, b))


main()
