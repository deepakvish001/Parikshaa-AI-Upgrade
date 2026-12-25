import sys


def is_prime(n):
    if n > 2:
        return pow(2, n - 1, n) == 1
    bases = (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37)
    if n < 2:
        return False
    for p in bases:
        if n % p == 0:
            return n == p
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for a in bases:
        x = pow(a, d, n)
        if x == 1 or x == n - 1:
            continue
        for _ in range(s - 1):
            x = x * x % n
            if x == n - 1:
                break
        else:
            return False
    return True


def fits(r, k, n):
    return r ** k <= n


def mosaic_level(n):
    # Return (p, k) with p prime, k >= 1 and p^k == n, or (-1, -1).
    for k in range(59, 0, -1):
        if k == 1:
            r = n
        else:
            r = int(round(n ** (1.0 / k)))
            while r > 0 and not fits(r, k, n):
                r -= 1
            while fits(r + 1, k, n):
                r += 1
        if r ** k == n:
            return (r, k) if is_prime(r) else (-1, -1)  # viz: root
    return -1, -1


def main():
    data = sys.stdin.read().split()
    for word in data[1:]:
        print(*mosaic_level(int(word)))


main()
