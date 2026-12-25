import sys


M = 998244353


def expected_walk(n, s, x, p):
    inv = pow(100, M - 2, M)
    far = sorted(((abs(x[i] - s), x[i] > s, p[i]) for i in range(n)), reverse=True)
    none = [1, 1]
    total = 0
    for i in range(n):
        d, side, percent = far[i]
        none[side] = none[side] * (100 - percent) * inv % M
        below = far[i + 1][0] if i + 1 < n else 0
        left = 1 - none[0]
        right = 1 - none[1]
        total = (total + (d - below) * (left + right + left * right)) % M  # viz: piece
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s = data[0], data[1]
    x = data[2::2]
    p = data[3::2]
    print(expected_walk(n, s, x, p))


main()
