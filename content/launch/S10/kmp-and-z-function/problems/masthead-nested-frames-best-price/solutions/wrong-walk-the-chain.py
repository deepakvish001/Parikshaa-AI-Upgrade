import sys


def best_price(s, v):
    # v[L - 1] is the price of length L. Return the best total.
    n = len(s)
    pi = [0] * (n + 1)
    dp = [0] * (n + 1)
    best = [0] * (n + 1)
    k = 0
    j = 0
    for i in range(1, n + 1):
        ch = s[i - 1]
        if i > 1:
            while k > 0 and s[k] != ch:
                k = pi[k]
            if s[k] == ch:
                k += 1
            pi[i] = k
            while j > 0 and s[j] != ch:
                j = pi[j]
            if s[j] == ch:
                j += 1
            while 2 * j > i:
                j = pi[j]
        take = 0
        x = pi[i]
        while x > 0:
            if 2 * x <= i:
                take = max(take, dp[x])
            x = pi[x]
        dp[i] = v[i - 1] + take
    return dp[n]


def main():
    data = sys.stdin.read().split()
    print(best_price(data[0], [int(x) for x in data[1:]]))


main()
