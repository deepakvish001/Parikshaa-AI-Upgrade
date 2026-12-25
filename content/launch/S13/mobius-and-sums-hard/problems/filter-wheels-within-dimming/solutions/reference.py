import sys


P = 10**9 + 7


INV = [0, 1] + [pow(i, P - 2, P) for i in range(2, 40)]


def isqrt(x):
    s = int(x ** 0.5)
    while s * s > x:
        s -= 1
    while (s + 1) * (s + 1) <= x:
        s += 1
    return s


def extend(room, last, run, ways, free):
    # The chosen factors end with `last`, taken `run` times, and have `ways` placements;
    # `free` slots are empty. Add the placements of all longer lists whose new factors
    # are at least `last` and have a product of at most `room`.
    if ways == 0 or last > room:
        return 0
    again = ways * free % P * INV[run + 1] % P
    fresh = ways * free % P
    total = again + fresh * (room - last)
    if last * last <= room:
        total += extend(room // last, last, run + 1, again, free - 1)
    return (total + larger(room, last, fresh, free - 1)) % P


def larger(room, last, ways, free):
    # The next factor c is larger than `last`, it has been placed already (`ways`),
    # and at least one more factor follows it.
    s = isqrt(room)
    total, c = 0, last + 1
    while c * c * c <= room:
        total += extend(room // c, c, 1, ways, free)
        c += 1
    if c <= s:
        # exactly one more factor fits: c again, or anything from c + 1 to room // c
        n_c = s - c + 1
        gap = sum(map(room.__floordiv__, range(c, s + 1))) - (c + s) * n_c // 2
        total += ways * free % P * (gap + n_c * INV[2])
    return total % P


def rows(K, r):
    # the number of rows of K strengths with product at most r
    K %= P
    return (1 + K * (r - 1) + larger(r, 1, K, K - 1)) % P


def root(n, t):
    # the largest r with r^t <= n
    r = round(n ** (1 / t))
    while r**t > n:
        r -= 1
    while (r + 1) ** t <= n:
        r += 1
    return r


def count_wheels(k, n):
    # Return the number of different wheels, modulo P.
    phi = list(range(40))
    for i in range(1, 40):
        for j in range(2 * i, 40, i):
            phi[j] -= phi[i]
    total, clear, t = 0, k, 1  # clear: the turns that allow only clear glass
    while 2**t <= n:
        r = root(n, t)  # viz: repeat
        if k % t == 0:
            total += phi[t] * rows(k // t, r)
            clear -= phi[t]
        t += 1
    return (total + clear) % P * pow(k, P - 2, P) % P


def main():
    k, n = map(int, sys.stdin.read().split())
    print(count_wheels(k, n))


main()
