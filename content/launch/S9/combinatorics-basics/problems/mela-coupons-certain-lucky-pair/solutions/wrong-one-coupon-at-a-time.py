import sys


def main():
    n, m = map(int, sys.stdin.read().split())
    cnt = [0] * m
    for v in range(1, n + 1):
        cnt[v % m] += 1
    size, ways = 0, 1
    if cnt[0]:
        size, ways = 1, cnt[0] % 1000000007
    for r in range(1, (m + 1) // 2):
        a, b = cnt[r], cnt[m - r]
        size += max(a, b)
        if a == b and a > 0:
            ways = ways * 2 % 1000000007
    if m % 2 == 0 and cnt[m // 2]:
        size += 1
        ways = ways * cnt[m // 2] % 1000000007
    print(-1 if size == n else size + 1, ways)


main()
