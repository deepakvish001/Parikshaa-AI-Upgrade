import sys
from itertools import permutations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    far = [[0 if i == j else 10**18 for j in range(n)] for i in range(n)]
    for i in range(n - 1):
        u, v, w = data[1 + 3 * i: 4 + 3 * i]
        far[u - 1][v - 1] = far[v - 1][u - 1] = w
    for k in range(n):
        for i in range(n):
            for j in range(n):
                far[i][j] = min(far[i][j], far[i][k] + far[k][j])
    best = 10**18
    for order in permutations(range(n)):
        if all(order[i] != i for i in range(n)):
            best = min(best, sum(far[i][order[i]] for i in range(n)))
    print(best)


main()
