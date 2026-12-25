import sys


def count_headlines(p, K):
    # p[i] is the overlap after letter i (0-indexed list). Return the count modulo 1000000007.
    MOD = 1000000007
    n = len(p)
    if p[0] != 0:
        return 0
    s = [0]
    for i in range(1, n):
        if p[i] > p[i - 1] + 1:
            return 0
        s.append(s[p[i] - 1] if p[i] else i)  # viz: letter
    for i in range(1, n):
        j = 0
        for L in range(i, 0, -1):
            if s[:L] == s[i + 1 - L:i + 1]:
                j = L
                break
        if j != p[i]:
            return 0
    ways = K % MOD
    used = [1] * n
    for i in range(1, n):
        b = p[i - 1]
        if b:
            used[i] = used[b] + (1 if p[b] == 0 else 0)
        if p[i] == 0:
            ways = ways * max(0, K - used[i]) % MOD
    return ways


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_headlines(data[2:], data[1]))


main()
