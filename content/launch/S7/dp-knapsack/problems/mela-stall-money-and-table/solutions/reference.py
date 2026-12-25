import sys


def best_stock(n, M, S, cost, area, gain):
    best = [[0] * (S + 1) for _ in range(M + 1)]
    for i in range(n):
        c, a, g = cost[i], area[i], gain[i]
        for money in range(M, c - 1, -1):
            row, old = best[money], best[money - c]
            for room in range(S, a - 1, -1):
                if old[room - a] + g > row[room]:
                    row[room] = old[room - a] + g
        now = best[M][S]  # viz: lot
    return best[M][S]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, M, S = data[0], data[1], data[2]
    print(best_stock(n, M, S, data[3::3], data[4::3], data[5::3]))


main()
