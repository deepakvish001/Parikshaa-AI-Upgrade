def prime_powers(b):
    parts, p = [], 2
    while b > 1:
        if p * p > b:
            p = b
        a, q = 0, 1
        while b % p == 0:
            b //= p
            a += 1
            q *= p
        if a:
            parts.append((p, a, q))
        p += 1
    return parts


def last_beads(b, queries):
    # Return a list of (zeros, digit), one for each (n, k).
    # TODO: your code here
    return [(0, 0) for _ in queries]


def main():
    # read the input, solve, print
    pass


main()
