def square_root(d, p):
    # one y with y*y = d (mod p); d is a non-zero square and p is odd
    q, s = p - 1, 0
    while q % 2 == 0:
        q //= 2
        s += 1
    z = 2
    while pow(z, (p - 1) // 2, p) != p - 1:
        z += 1
    order, c, t, r = s, pow(z, q, p), pow(d, q, p), pow(d, (q + 1) // 2, p)
    while t != 1:
        i, u = 0, t
        while u != 1:
            u = u * u % p
            i += 1
        g = pow(c, 1 << (order - i - 1), p)
        order, c = i, g * g % p
        t = t * c % p
        r = r * g % p
    return r


def free_tokens(a, b, c, p):
    # Return [-1] if every token wins, else [count, tokens in increasing order].
    # TODO: your code here
    return [0]


def main():
    # read the input, solve, print
    pass


main()
