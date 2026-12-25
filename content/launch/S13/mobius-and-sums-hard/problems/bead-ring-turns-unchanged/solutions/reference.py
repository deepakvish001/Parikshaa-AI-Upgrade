import sys
from itertools import accumulate
from math import isqrt

MOD = 1000000007


def quiet_turns(n, k):
    # Return the sum of quiet turns over all patterns of length 1..n, modulo MOD.
    k %= MOD
    back = pow(k - 1, MOD - 2, MOD)

    def powers(x):
        # k + k^2 + ... + k^x
        if k == 1:
            return x % MOD
        return (pow(k, x + 1, MOD) - k) * back % MOD

    size = min(n, int(n ** (2 / 3)) + 1)
    phi = list(range(size + 1))
    for p in range(2, size + 1):
        if phi[p] == p:
            for j in range(p, size + 1, p):
                phi[j] -= phi[j] // p
    small = list(accumulate(phi))
    far = n // size
    big = [0] * (far + 1)  # big[j] = phi(1) + ... + phi(n // j)
    for j in range(far, 0, -1):
        x = n // j
        s = isqrt(x)
        value = x * (x + 1) // 2 + s * small[s]
        value -= sum([phi[v] * (x // v) for v in range(1, s + 1)])
        cut = min(s, far // j)
        value -= sum(big[2 * j:cut * j + 1:j])
        value -= sum([small[x // i] for i in range(max(2, cut + 1), s + 1)])
        big[j] = value

    total, left, before = 0, 1, 0
    while left <= n:
        v = n // left
        right = n // v
        upto = small[right] if right <= size else big[v]
        total = (total + (upto - before) * powers(v)) % MOD  # viz: block
        before = upto
        left = right + 1
    return total


def main():
    n, k = map(int, sys.stdin.read().split())
    print(quiet_turns(n, k))


main()
