import sys


def final_spot(x, y, k, poles):
    # poles is a list of (a, b). Return the final (x, y).
    u, v = x, y
    for a, b in poles:
        u, v = 2 * a - u, 2 * b - v  # viz: hop
    if len(poles) % 2 == 0:
        return x + k * (u - x), y + k * (v - y)
    return (u, v) if k % 2 == 1 else (x, y)


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, k, x, y = data[:4]
    poles = [(data[4 + 2 * i], data[5 + 2 * i]) for i in range(n)]
    print(*final_spot(x, y, k, poles))


main()
