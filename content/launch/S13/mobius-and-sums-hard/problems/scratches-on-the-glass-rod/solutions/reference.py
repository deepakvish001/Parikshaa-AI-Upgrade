import sys


P = 998244353


def squares(m):
    # 1 + 4 + 9 + ... + m * m
    return m * (m + 1) * (2 * m + 1) // 6


def pieces(m):
    # the sum of b * d over b, d <= m with b + d > m
    side = m * (m + 1) // 2
    return side * side - (m + 2) * (m + 1) * m * (m - 1) // 24


def sum_of_fineness(n):
    # Return the sum of the fineness of all pieces, modulo P.
    size = min(n, int(1.2 * n ** (2 / 3)) + 1)
    mu = [1] * (size + 1)
    composite = bytearray(size + 1)
    for v in range(2, size + 1):
        if composite[v]:
            continue
        mu[v::v] = [-x for x in mu[v::v]]
        if v * v <= size:
            composite[v * v::v] = b"\x01" * len(range(v * v, size + 1, v))
            mu[v * v::v * v] = [0] * len(range(v * v, size + 1, v * v))
    small = [0] * (size + 1)  # small[i]: sum of mu(g) * g * g for g <= i
    run = 0
    for g in range(1, size + 1):
        if mu[g]:
            run = (run + mu[g] * g * g) % P
        small[g] = run
    far = n // size
    big = [0] * (far + 1)  # big[j]: the same sum up to n // j
    for j in range(far, 0, -1):
        x = n // j
        s = int(x ** 0.5)
        while s * s > x:
            s -= 1
        while (s + 1) * (s + 1) <= x:
            s += 1
        value = 1 + squares(s) * small[s]
        value -= sum([mu[b] * b * b * squares(x // b) for b in range(1, s + 1) if mu[b]])
        cut = min(s, far // j)
        value -= sum([i * i * big[j * i] for i in range(2, cut + 1)])
        value -= sum([i * i * small[x // i] for i in range(max(cut, 1) + 1, s + 1)])
        big[j] = value % P
    total, before, left = 0, 0, 1
    while left <= n:
        m = n // left
        right = n // m
        upto = small[right] if right <= size else big[m]
        total = (total + (upto - before) * pieces(m)) % P  # viz: block
        before, left = upto, right + 1
    return total


def main():
    print(sum_of_fineness(int(sys.stdin.read())))


main()
