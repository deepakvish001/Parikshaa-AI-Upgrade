import sys


def cheapest_order(n, s, k, c, m, f):
    tries = [0, min(1, m), min(m, n // k), min(m, (n + k - 1) // k)]
    best = n * s
    for i, x in enumerate(tries):
        cost = x * c + max(0, n - x * k) * s
        if x > 0:
            cost += f
        best = min(best, cost)  # viz: check
    return best


def main():
    n, s, k, c, m, f = map(int, sys.stdin.read().split())
    print(cheapest_order(n, s, k, c, m, f))


main()
