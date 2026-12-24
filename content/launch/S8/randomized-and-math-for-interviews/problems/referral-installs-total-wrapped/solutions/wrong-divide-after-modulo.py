import sys


def counter_shows(a, r, n, m):
    # Return (a + a*r + ... + a*r^(n-1)) % m.
    total, power = 0, 1 % m
    terms = 0
    bits = bin(n)[2:]
    for at, bit in enumerate(bits):
        terms *= 2
        total = total * (1 + power) % m
        power = power * power % m  # viz: bit
        if bit == "1":
            total = (total * r + 1) % m
            power = power * r % m
            terms += 1
    if r == 1:
        return a % m * (n % m) % m
    return a % m * ((pow(r, n, m) - 1) // (r - 1)) % m


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for c in range(data[0]):
        print(counter_shows(*data[1 + 4 * c:5 + 4 * c]))


main()
