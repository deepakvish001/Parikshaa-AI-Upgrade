import sys
from operator import mul

MOD = 1000000007


def walks(matrix, L, s, t):
    row = [0] * len(matrix)
    row[s] = 1
    while L:
        cols = list(zip(*matrix))
        if L & 1:
            row = [sum(map(mul, row, col)) % MOD for col in cols]
        matrix = [[sum(map(mul, line, col)) % MOD for col in cols] for line in matrix]
        L >>= 1  # viz: bit
    return row[t]


def count_walks(n, edges, L, s, t, w):
    # edges is a list of pairs (u, v); plots are numbered from 1.
    every = [[0] * n for _ in range(n)]
    for u, v in edges:
        every[u - 1][v - 1] += 1
    dry = [line[:] for line in every]
    for i in range(n):
        dry[i][w - 1] = 0
        dry[w - 1][i] = 0
    total = walks(every, L, s - 1, t - 1)
    avoiding = walks(dry, L, s - 1, t - 1)
    return (total - avoiding) % MOD


def main():
    data = sys.stdin.read().split()
    n, m, L, s, t, w = map(int, data[:6])
    edges = [(int(data[6 + 2 * i]), int(data[7 + 2 * i])) for i in range(m)]
    print(count_walks(n, edges, L, s, t, w))


main()
