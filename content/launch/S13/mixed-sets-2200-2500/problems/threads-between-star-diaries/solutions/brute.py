import sys
from itertools import product


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, K = data[0], data[1]
    x = [data[2 + i * K : 2 + i * K + K] for i in range(n)]
    lines = [[sum(a * b for a, b in zip(p, q)) for q in x] for p in x]
    if n == 1:
        print(1)
        return
    total = 0
    for prufer in product(range(n), repeat=n - 2):
        degree = [1 + prufer.count(v) for v in range(n)]
        ways = 1
        for v in prufer:
            leaf = degree.index(1)
            ways *= lines[leaf][v]
            degree[leaf] -= 1
            degree[v] -= 1
        a = degree.index(1)
        b = degree.index(1, a + 1)
        total += ways * lines[a][b]
    print(total % 1000000007)


main()
