import sys


def expected_board(k, score):
    # Return the expected points modulo 1000000007.
    mod = 1000000007
    n = len(score)
    inv = [0, 1] + [0] * n
    for i in range(2, n + 1):
        inv[i] = (mod - mod // i) * inv[mod % i] % mod
    rank = sorted(score, reverse=True)
    total = 0
    m = n
    for i in range(n - 1, -1, -1):
        if i == n - 1 or rank[i] != rank[i + 1]:
            m = i + 1
        total = (total + rank[i] * min(k, m) * inv[m]) % mod  # viz: add
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[:2]
    print(expected_board(k, data[2:2 + n]))


main()
