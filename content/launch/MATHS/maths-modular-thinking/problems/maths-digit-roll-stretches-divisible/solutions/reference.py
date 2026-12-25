import sys


def count_stretches(s, k):
    n = len(s)
    digits = [int(ch) for ch in s]
    m, twos, fives = k, 0, 0
    while m % 2 == 0:
        m //= 2
        twos += 1
    while m % 5 == 0:
        m //= 5
        fives += 1
    tail = k // m
    c = max(twos, fives)
    long_from = max(c, 1)
    suf = [0] * (n + 1)
    power = 1 % m
    for i in range(n - 1, -1, -1):
        suf[i] = (digits[i] * power + suf[i + 1]) % m
        power = power * 10 % m
    seen = {}
    total = 0
    for r in range(1, n + 1):
        if r >= long_from:
            key = suf[r - long_from]
            seen[key] = seen.get(key, 0) + 1
        value, place = 0, 1
        for length in range(1, min(c, r) + 1):
            value = (value + digits[r - length] * place) % k
            place = place * 10 % k
            if length < long_from and value == 0:
                total += 1
        if r >= long_from and value % tail == 0:  # viz: end
            total += seen.get(suf[r], 0)
    return total


def main():
    data = sys.stdin.read().split()
    print(count_stretches(data[0], int(data[1])))


main()
