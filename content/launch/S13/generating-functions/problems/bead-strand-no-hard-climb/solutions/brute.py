import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    c = data[3:]
    # ways[i][r]: the last bead has level i, the climb that ends there has r beads
    ways = [[0] * (k + 1) for _ in range(m)]
    for i in range(m):
        ways[i][1] = c[i]
    for _ in range(n - 1):
        after = [[0] * (k + 1) for _ in range(m)]
        for i in range(m):
            for r in range(1, k):
                if ways[i][r]:
                    for j in range(m):
                        now = r + 1 if j > i else 1
                        if now < k:
                            after[j][now] = (after[j][now] + ways[i][r] * c[j]) % 998244353
        ways = after
    print(sum(sum(row[1:k]) for row in ways) % 998244353)


main()
