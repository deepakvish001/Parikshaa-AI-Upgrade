import sys
import math


def best_scoop(a):
    # Return (g, cost).
    n = len(a)
    suffix = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        suffix[i] = math.gcd(suffix[i + 1], a[i])
    left, best_g, best_cost = 0, 0, 0
    for i in range(n):
        if a[i] != min(a):
            left = math.gcd(left, a[i])
            continue
        g = math.gcd(left, suffix[i + 1])
        down = a[i] - a[i] % g
        cost = 10**9
        if down >= 1:
            cost = a[i] - down
        if down + g <= 10**9:
            cost = min(cost, down + g - a[i])
        if g > best_g or (g == best_g and cost < best_cost):  # viz: pot
            best_g, best_cost = g, cost
        left = math.gcd(left, a[i])
    return best_g, best_cost


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    print(*best_scoop(a))


main()
