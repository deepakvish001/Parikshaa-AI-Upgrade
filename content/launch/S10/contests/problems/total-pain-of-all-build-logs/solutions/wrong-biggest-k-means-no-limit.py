import sys
from operator import mul


MOD = 1000000007


def matmul(x, y):
    columns = list(zip(*y))
    return [[sum(map(mul, row, col)) % MOD for col in columns] for row in x]


def release_pain(n, k):
    if k >= 8:
        return n % MOD * ((n + 1) % MOD) * pow(2, n - 2, MOD) % MOD
    size = 3 * (k + 1)
    step = [[0] * size for _ in range(size)]
    vec = [1] + [0] * (size - 1)
    for s in range(k + 1):
        for j in range(3):
            step[3 * s + j][j] = 1
        if s < k:
            t = 3 * (s + 1)
            step[3 * s][t] = step[3 * s][t + 1] = step[3 * s][t + 2] = 1
            step[3 * s + 1][t + 1] = 1
            step[3 * s + 1][t + 2] = 2
            step[3 * s + 2][t + 2] = 1  # viz: build
    while n > 0:
        if n & 1:
            vec = matmul([vec], step)[0]
        step = matmul(step, step)
        n >>= 1  # viz: bit
    return sum(vec[2::3]) % MOD


def main():
    n, k = map(int, sys.stdin.read().split())
    print(release_pain(n, k))


main()
