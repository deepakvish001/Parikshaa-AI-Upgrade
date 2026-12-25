import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, n, k = data[:3]
    code = data[3:]
    size = 1 << m
    ways = [[0] * size for _ in range(n)]
    for b in range(n):
        ways[b][code[b]] += 1
    for _ in range(k - 1):
        new = [[0] * size for _ in range(n)]
        for b in range(n):
            for a in range(n):
                if a != b:
                    for x in range(size):
                        new[b][x ^ code[b]] += ways[a][x]
        ways = [[v % 998244353 for v in row] for row in new]
    print(*[sum(ways[b][x] for b in range(n)) % 998244353 for x in range(size)])


main()
