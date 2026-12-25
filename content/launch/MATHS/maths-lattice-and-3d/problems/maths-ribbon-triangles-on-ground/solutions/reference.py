import sys


MOD = 10**9 + 7


def count_ribbons(n, m):
    # Return the number of peg triangles modulo 10^9 + 7.
    low = min(n, m)
    phi = list(range(low + 1))
    for p in range(2, low + 1):
        if phi[p] == p:
            for j in range(p, low + 1, p):
                phi[j] -= phi[j] // p
    pegs = (n + 1) * (m + 1)
    total = pegs * (pegs - 1) * (pegs - 2) // 6
    straight = (m + 1) * ((n + 1) * n * (n - 1) // 6) + (n + 1) * ((m + 1) * m * (m - 1) // 6)
    slanted = 0
    for d in range(2, low + 1):
        s, t = n // d, m // d
        a = s * (n + 1) - d * s * (s + 1) // 2
        b = t * (m + 1) - d * t * (t + 1) // 2
        slanted += phi[d] * a * b  # viz: divisor
    return (total - straight - 2 * slanted) % MOD


def main():
    n, m = map(int, sys.stdin.read().split())
    print(count_ribbons(n, m))


main()
