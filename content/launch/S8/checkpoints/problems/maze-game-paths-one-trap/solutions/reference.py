import sys


def safe_paths(w, h, traps):
    # traps is a list of (x, y). Return the paths with at most one trap, modulo 1000000007.
    M = 1000000007
    size = w + h + 1
    fact = [1] * size
    for i in range(1, size):
        fact[i] = fact[i - 1] * i % M
    inv = [1] * size
    inv[-1] = pow(fact[-1], M - 2, M)
    for i in range(size - 1, 0, -1):
        inv[i - 1] = inv[i] * i % M

    def ways(dx, dy):
        return fact[dx + dy] * inv[dx] % M * inv[dy] % M

    points = sorted(traps) + [(w, h)]
    first, second = [], []
    for x, y in points:
        once = twice = 0
        for (px, py), a, b in zip(points, first, second):
            if py <= y:
                way = ways(x - px, y - py)
                once += a * way
                twice += b * way
        first.append((ways(x, y) - once) % M)  # viz: point
        second.append((once - twice) % M)
    return (first[-1] + second[-1]) % M


def main():
    data = list(map(int, sys.stdin.read().split()))
    w, h, k = data[:3]
    traps = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(k)]
    print(safe_paths(w, h, traps))


main()
