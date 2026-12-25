import sys


def best_season_catch(n, k, north, south):
    home = [-10**18] * (k + 1)
    sea = [-10**18] * (k + 1)
    home[0] = 0
    for i in range(n):
        for j in range(k, 0, -1):
            gain = north[i] if j % 2 == 1 else south[i]
            old = sea[j]
            sea[j] = (old if old > home[j - 1] else home[j - 1]) + gain
            if old > home[j]:
                home[j] = old  # both moves use yesterday
            best_j = max(sea[j], home[j])  # viz: trip
    return max(max(home), max(sea))


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(best_season_catch(n, data[1], data[2:n + 2], data[n + 2:]))


main()
