import sys


M = 998244353


def expected_walk(n, s, x, p):
    inv = pow(100, M - 2, M)
    far = sorted(((abs(x[i] - s), x[i] > s, p[i]) for i in range(n)), reverse=True)
    none = [1, 1]
    total = 0
    reach = [0, 0]
    exact = [0.0, 0.0]
    empty = [1.0, 1.0]
    for i in range(n):
        d, side, percent = far[i]
        none[side] = none[side] * (100 - percent) * inv % M
        below = far[i + 1][0] if i + 1 < n else 0
        left = 1 - none[0]
        right = 1 - none[1]
        reach[0] += (d - below) * left
        reach[1] += (d - below) * right
        empty[side] *= 1 - percent / 100
        for k in (0, 1):
            exact[k] += (d - below) * (1 - empty[k])
    twice = 0 if exact[0] <= exact[1] else 1
    return (reach[0] + reach[1] + reach[twice]) % M


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s = data[0], data[1]
    x = data[2::2]
    p = data[3::2]
    print(expected_walk(n, s, x, p))


main()
