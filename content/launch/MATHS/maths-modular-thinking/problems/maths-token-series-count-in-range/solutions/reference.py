import sys
from bisect import bisect_left


def count_shows(m, a, b, queries):
    positions = [[] for _ in range(m)]
    x, y, period = a, b, 0
    while True:
        positions[x].append(period)
        period += 1
        x, y = y, (x + y) % m  # viz: step
        if x == a and y == b:
            break

    def up_to(n, t):
        spots = positions[t]
        return n // period * len(spots) + bisect_left(spots, n % period)

    return [up_to(high, t) - up_to(low - 1, t) for low, high, t in queries]


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, a, b, q = data[:4]
    queries = [data[4 + 3 * j:7 + 3 * j] for j in range(q)]
    print("\n".join(map(str, count_shows(m, a, b, queries))))


main()
