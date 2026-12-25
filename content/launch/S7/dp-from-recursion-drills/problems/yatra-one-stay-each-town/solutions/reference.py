import sys


def best_trip(budget, towns):
    dp = [0] + [-1] * budget
    for town in towns:
        nxt = [-1] * (budget + 1)
        for k in range(3):
            cost, comfort = town[2 * k], town[2 * k + 1]
            nxt = [max(nxt[s], dp[s - cost] + comfort if s >= cost and dp[s - cost] >= 0 else -1) for s in range(budget + 1)]  # viz: stay
        dp = nxt
    return max(dp)


def main():
    data = list(map(int, sys.stdin.read().split()))
    towns = [data[2 + 6 * i:8 + 6 * i] for i in range(data[0])]
    print(best_trip(data[1], towns))


main()
