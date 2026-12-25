import sys


MOD = 1000000007


def count_walks(n, m, hills):
    fact = [1] * (n + m + 1)
    for i in range(1, n + m + 1):
        fact[i] = fact[i - 1] * i % MOD  # viz: fact
    inverse = [1] * (n + m + 1)
    inverse[n + m] = pow(fact[n + m], MOD - 2, MOD)
    for i in range(n + m, 0, -1):
        inverse[i - 1] = inverse[i] * i % MOD

    def good(ax, ay, bx, by):
        east, north = bx - ax, by - ay
        steps = east + north
        ways = fact[steps] * inverse[east] % MOD * inverse[north] % MOD
        low = by - ax - 1
        if low >= 0:
            ways -= fact[steps] * inverse[low] % MOD * inverse[steps - low] % MOD
        return ways % MOD

    points = sorted(hills) + [(n, m)]
    first = []
    for i, (x, y) in enumerate(points):
        value = good(0, 0, x, y)
        for j in range(i):
            px, py = points[j]
            if py <= y:
                value -= first[j] * good(px, py, x, y)
        first.append(value % MOD)  # viz: point
    return first[-1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    hills = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(k)]
    print(count_walks(n, m, hills))


main()
