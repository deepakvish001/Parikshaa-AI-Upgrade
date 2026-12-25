import sys


def prize_fund(n):
    # n is N as a string. Return the sum of all prizes modulo 1000000007.
    mod = 1000000007
    width = len(n)
    power = [1] * (width + 1)
    ones = [0] * (width + 1)
    for i in range(1, width + 1):
        power[i] = power[i - 1] * 10 % mod
        ones[i] = (ones[i - 1] * 10 + 1) % mod
    weight = [ones[c] * power[width - c] % mod for c in range(width + 1)]
    total = 0
    for t in range(1, 10):
        loose = [0]
        tight = 0
        for ch in n:
            b = int(ch)
            small, big = t, 10 - t
            loose = [(u * small + v * big) % mod for u, v in zip(loose + [0], [0] + loose)]
            loose[tight] += min(b, t)
            loose[tight + 1] += max(0, b - t)
            if b >= t:
                tight += 1
        loose[tight] += 1
        total = (total + sum(a * w for a, w in zip(loose, weight))) % mod  # viz: level
    return total


def main():
    print(prize_fund(sys.stdin.read().split()[0]))


main()
