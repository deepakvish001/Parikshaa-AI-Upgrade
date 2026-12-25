def is_prime(n):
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
    # TODO: your code here
    return -1, -1


def main():
    # read the input, solve, print
    pass


main()
