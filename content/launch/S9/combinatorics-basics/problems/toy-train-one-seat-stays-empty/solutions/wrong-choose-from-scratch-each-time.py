import sys


MOD = 1000000007


def part(seats, kids):
    if kids == 0:
        return 1
    return (seats + 1 - kids) * pow(seats + 1, kids - 1, MOD) % MOD


def count_lists(s, c, x):
    # Return the number of favourite lists (mod MOD) that seat everyone and leave seat x empty.
    front = x - 1
    back = s - x
    low = max(0, c - back)
    high = min(c, front)
    if low > high:
        return 0
    inv = [0, 1] + [0] * high
    for i in range(2, high + 1):
        inv[i] = MOD - (MOD // i) * inv[MOD % i] % MOD
    total = 0
    for j in range(high + 1):
        ways = 1
        for i in range(1, j + 1):
            ways = ways * (c - i + 1) % MOD * inv[i] % MOD
        if j >= low:
            total = (total + ways * part(front, j) % MOD * part(back, c - j)) % MOD  # viz: split
    return total


def main():
    s, c, x = map(int, sys.stdin.read().split())
    print(count_lists(s, c, x))


main()
