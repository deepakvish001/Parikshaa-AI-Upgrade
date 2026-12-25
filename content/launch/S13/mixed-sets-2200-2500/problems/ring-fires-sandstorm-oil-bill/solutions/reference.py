import sys


MOD = 998244353


def expected_report(a):
    # a is the oil of the fires around the ring. Return the expected sum modulo MOD.
    from operator import mul
    n = len(a)
    inv = [0, 1] + [0] * n
    for i in range(2, n + 1):
        inv[i] = (MOD - MOD // i) * inv[MOD % i] % MOD
    harmonic = [0] * (n + 1)
    for i in range(1, n + 1):
        harmonic[i] = (harmonic[i - 1] + inv[i]) % MOD

    def inside(d):  # fires strictly between the two, on the side with distance d
        return (d - 1) * (inv[d + 1] - 2 * inv[n]) + 2 * (harmonic[n] - harmonic[n - d + 1])

    alone = 1 + 2 * (harmonic[n] - 1) - (n - 1) * inv[n]
    answer = alone * sum(map(mul, a, a)) % MOD
    for d in range(1, n):
        together = 2 * (inv[d + 1] + inv[n - d + 1] - inv[n]) + inside(d) + inside(n - d)
        products = sum(map(mul, a, a[d:]))
        answer = (answer + 2 * together * products) % MOD  # viz: distance
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(expected_report(data[1:]))


main()
