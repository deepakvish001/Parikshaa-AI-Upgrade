import sys


P = 10**9 + 7


def count_sub_crystals(n):
    # Return the number of sub-crystals that are not enlarged, thinness at most n, modulo P.
    size = min(n, int(0.45 * n ** (2 / 3)) + 40)
    sigma = [1] * (size + 1)  # sigma[i]: sum of the divisors of i
    sigma[0] = 0
    for i in range(2, size + 1):
        if 2 * i > size:
            sigma[i] += i
        else:
            sigma[i::i] = [v + i for v in sigma[i::i]]
    for i in range(1, size + 1):
        sigma[i] += sigma[i - 1]  # now a prefix sum
    far = n // size
    big = [0] * (far + 1)  # big[j]: the prefix sum of sigma up to n // j
    for j in range(1, far + 1):
        x = n // j
        s = int(x ** 0.5)
        while s * s > x:
            s -= 1
        while (s + 1) * (s + 1) <= x:
            s += 1
        value = 0
        for i in range(1, s + 1):
            q = x // i
            value += q * (q + 1 + 2 * i)
        big[j] = value // 2 - s * (s * (s + 1) // 2)
    cube = 1
    while (cube + 1) ** 3 <= n:
        cube += 1
    mu = [0, 1] + [0] * cube
    for i in range(1, cube + 1):
        for j in range(2 * i, cube + 1, i):
            mu[j] -= mu[i]
    total = 0
    for k in range(1, cube + 1):
        if mu[k] == 0:
            continue
        k3 = k * k * k
        m = n // k3
        before, left = 0, 1
        while left <= m:
            v = m // left
            right = m // v
            upto = right * (right + 1) * (2 * right + 1) // 6
            inner = sigma[v] if v <= size else big[k3 * left]
            total = (total + mu[k] * (upto - before) * inner) % P  # viz: block
            before, left = upto, right + 1
    return total


def main():
    print(count_sub_crystals(int(sys.stdin.read())))


main()
