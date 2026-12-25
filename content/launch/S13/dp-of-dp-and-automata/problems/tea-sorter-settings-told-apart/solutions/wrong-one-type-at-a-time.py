import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    lamp = data[2:2 + n]
    go = [[x - 1 for x in data[2 + n + m * s:2 + n + m * s + m]] for s in range(n)]
    far = 10 ** 9
    cost = [[far] * n for _ in range(n)]
    for j in range(m):
        now = list(range(n))
        for length in range(2 * n + 2):
            for a in range(n):
                for b in range(n):
                    if lamp[now[a]] != lamp[now[b]] and length < cost[a][b]:
                        cost[a][b] = length
            now = [go[s][j] for s in now]
    pairs = [cost[a][b] for a in range(n) for b in range(a + 1, n)]
    print(sum(c for c in pairs if c < far), sum(1 for c in pairs if c >= far))


main()
