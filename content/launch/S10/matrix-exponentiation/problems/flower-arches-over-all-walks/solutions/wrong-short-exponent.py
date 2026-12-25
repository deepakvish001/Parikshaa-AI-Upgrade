import sys
from operator import mul

MOD = 1000000007


def times(x, y):
    cols = list(zip(*y))
    return [[sum(map(mul, row, col)) % MOD for col in cols] for row in x]


def total_arches(n, edges, L, s, t):
    # edges is a list of triples (u, v, r); fountains are numbered from 1.
    A = [[0] * n for _ in range(n)]
    D = [[0] * n for _ in range(n)]
    for u, v, r in edges:
        A[u - 1][v - 1] += 1
        D[u - 1][v - 1] += r
    ways = [0] * n
    arches = [0] * n
    ways[s - 1] = 1
    L %= MOD - 1
    while L:
        if L & 1:
            cols = list(zip(*A))
            tolls = list(zip(*D))
            new_ways = [0] * n
            new_arches = [0] * n
            for j in range(n):
                new_ways[j] = sum(map(mul, ways, cols[j])) % MOD
                new_arches[j] = (sum(map(mul, ways, tolls[j])) + sum(map(mul, arches, cols[j]))) % MOD  # viz: cell
            ways, arches = new_ways, new_arches
        left, right = times(A, D), times(D, A)
        D = [[(x + y) % MOD for x, y in zip(row, other)] for row, other in zip(left, right)]
        A = times(A, A)
        L >>= 1
    return arches[t - 1]


def main():
    data = sys.stdin.read().split()
    n, m, L, s, t = map(int, data[:5])
    edges = [tuple(map(int, data[5 + 3 * i:8 + 3 * i])) for i in range(m)]
    print(total_arches(n, edges, L, s, t))


main()
