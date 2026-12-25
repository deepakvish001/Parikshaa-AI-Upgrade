import sys


def main():
    from itertools import combinations, permutations

    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    mod = 10**9 + 7
    far = [[0] * n for _ in range(n)]
    for i in range(1, n):
        p, w = data[2 * i] - 1, data[2 * i + 1]
        for j in range(i):
            far[i][j] = far[j][i] = far[p][j] + w
    total = 0
    for count in range(1, n + 1):
        for chosen in combinations(range(n), count):
            ways = 0
            for used in range(count + 1):
                sign = -1 if (count - used) % 2 else 1
                subsets = sum(1 for _ in combinations(chosen, used))
                ways += sign * subsets * pow(used, k, mod)
            best = None
            for order in permutations(chosen):
                at, ride = 0, 0
                for place in order:
                    ride += far[at][place]
                    at = place
                if best is None or ride < best:
                    best = ride
            total += ways * best
    print(total % mod * pow(pow(n, k, mod), mod - 2, mod) % mod)


main()
