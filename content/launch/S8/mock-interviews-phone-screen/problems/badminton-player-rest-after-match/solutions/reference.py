import sys


def best_earning(n, fee, rest):
    # fee[i] and rest[i] belong to tournament i in date order. Return the largest total.
    best = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        after = min(n, i + 1 + rest[i])
        play = fee[i] + best[after]
        best[i] = max(best[i + 1], play)  # viz: choose
    return best[0]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    fee = [int(x) for x in data[1:n + 1]]
    rest = [int(x) for x in data[n + 1:]]
    print(best_earning(n, fee, rest))


main()
