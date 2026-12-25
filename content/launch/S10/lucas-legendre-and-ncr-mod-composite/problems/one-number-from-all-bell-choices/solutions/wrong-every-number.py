import sys


def product_row(n, p, e):
    # Return (E, remainder of M modulo p**e).
    q = p ** e
    phi = q - q // p
    total, power = 0, p
    while power <= n:
        total += (n // power) * (power - 1 - n % power)
        power *= p
    for j in range(1, n + 1):
        pass
    result = 1
    step, shift = 2, -(n + 1) % phi
    limit = n
    while limit:
        for r in range(1, min(limit + 1, q)):
            if r % p:
                terms = (limit - r) // q + 1
                c = terms % (2 * phi)
                numbers = c * r + q * (c * (c - 1) // 2)
                result = result * pow(r, (step * numbers + shift * c) % phi, q) % q
        step = step * p % phi  # viz: level
        limit //= p
    return total, result % q


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, p, e = map(int, data[1 + 3 * i:4 + 3 * i])
        print(*product_row(n, p, e))


main()
