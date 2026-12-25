import sys


def count_days(n, h, s, e):
    # Levels 0..h, start s, end e, n moves of +1 or -1. Return the count mod 1000000007.
    mod = 1000000007
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % mod
    inverse = [1] * (n + 1)
    inverse[n] = pow(fact[n], mod - 2, mod)
    for i in range(n, 0, -1):
        inverse[i - 1] = inverse[i] * i % mod

    def ending(move):
        if move < -n or move > n or (n + move) & 1:
            return 0
        up = (n + move) // 2
        return inverse[up] * inverse[n - up] % mod

    def band(low, high):
        if not (low <= s <= high and low <= e <= high):
            return 0
        a, b = s - low, e - low
        period = 2 * (high - low + 2)
        total = 0
        for move in range((b - a + n) % period - n, n + 1, period):
            total += ending(move)
        for move in range((b + a + 2 + n) % period - n, n + 1, period):
            total -= ending(move)
        return total % mod * fact[n] % mod

    answer = 0
    for low, high, sign in ((0, h, 1), (1, h, -1), (0, h - 1, -1), (1, h - 1, 1)):
        answer += sign * band(low, high)  # viz: band
    return answer % mod


def main():
    print(count_days(*map(int, sys.stdin.read().split())))


main()
