import sys


M = 998244353


def new_ball_chance(n, r, k, s):
    # Return the chance of exactly s new balls out after k draws, modulo M.
    if s > k:
        return 0
    wanted, s = s, min(r, k)
    inverse = [pow(n - x, M - 2, M) for x in range(s + 1)]
    stay = [(n - r) * inverse[x] % M for x in range(s + 1)]
    take = [(r - x) * inverse[x] % M for x in range(s + 1)]
    dp = [0] * (s + 1)
    dp[0] = 1
    for draw in range(k):
        for x in range(min(s, draw + 1), 0, -1):
            dp[x] = (dp[x] * stay[x] + dp[x - 1] * take[x - 1]) % M  # viz: move
        dp[0] = dp[0] * stay[0] % M  # viz: zero
    return sum(dp[wanted:]) % M


def main():
    n, r, k, s = map(int, sys.stdin.read().split())
    print(new_ball_chance(n, r, k, s))


main()
