import sys


def ropeway_cost(n, a, b):
    # a[0], b[0] belong to the first station. Return the smallest total cost.
    order = sorted(range(n), key=lambda i: a[i] - b[i])
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    total, left = 0, n - 1
    inf = 10**18
    while left:
        comp = [find(i) for i in range(n)]
        cost = [inf] * n
        mate = [0] * n
        for side, gain, own in ((order, b, a), (order[::-1], a, b)):
            v1 = v2 = inf
            i1 = i2 = 0
            g1 = -1
            for i in side:
                g, x = comp[i], gain[i]
                if x < v1:
                    if g != g1:
                        v2, i2 = v1, i1
                    v1, i1, g1 = x, i, g
                elif x < v2 and g != g1:
                    v2, i2 = x, i
                if g != g1:
                    value, j = v1 + own[i], i1
                else:
                    value, j = v2 + own[i], i2
                if value < cost[g]:
                    cost[g] = value
                    mate[g] = j
        for g in range(n):
            if comp[g] == g:
                x, y = find(g), find(mate[g])
                if x != y:
                    parent[x] = y
                    total += cost[g]  # viz: join
                    left -= 1
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(ropeway_cost(n, data[1:1 + n], data[1 + n:1 + 2 * n]))


main()
