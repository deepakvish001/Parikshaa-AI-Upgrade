import sys


MOD = 1000000007


def up_to(n):
    total = 0
    power = 2
    level = 1
    while power // 2 < n:
        first = power // 2 + 1
        last = min(power, n)
        count = last - first + 1
        block = (level + 1) * ((first + last) * count // 2) - power * count
        total = (total + block) % MOD  # viz: block
        power *= 2
        level += 1
    return total


def total_minutes(l, r):
    # Return (E(l) + ... + E(r)) modulo 1000000007.
    total = 0
    for m in range(l, r + 1):
        level = (m - 1).bit_length()
        total += m * (level + 1) - (1 << level)
    return total % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        print(total_minutes(data[1 + 2 * i], data[2 + 2 * i]))


main()
