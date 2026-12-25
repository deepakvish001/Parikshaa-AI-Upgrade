import sys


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
    if a == 0 and b == 0 and c == 0:
        roots = None
    elif p == 2:
        roots = [x for x in (0, 1) if (a * x + b * x + c) % 2 == 0]
    elif a == 0:
        roots = [] if b == 0 else [(p - c) * pow(b, p - 2, p) % p]
    else:
        d = (b * b - 4 * a * c) % p
        half = pow(2 * a, p - 2, p)
        if d == 0:
            roots = [(p - b) * half % p]
        elif pow(d, (p - 1) // 2, p) != 1:
            roots = []
        else:
            r = pow(d, (p + 1) // 4, p)
            roots = sorted([(r - b) * half % p, (p - r - b) * half % p])
    res = [-1] if roots is None else [len(roots)] + roots  # viz: done
    return res


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(*free_tokens(*[int(v) for v in data[4 * i + 1:4 * i + 5]]))


main()
