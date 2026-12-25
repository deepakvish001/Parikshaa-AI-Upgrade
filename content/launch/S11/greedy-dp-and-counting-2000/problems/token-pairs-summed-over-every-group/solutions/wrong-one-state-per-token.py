import sys


MOD = 1000000007


def total_pairs(x, gap):
    # Return the number of pairs added over all groups, modulo 1000000007.
    x = sorted(x)
    free_ways, free_sum = 1, 0
    open_ways, open_sum = 0, 0
    born = []
    old = 0
    for i, value in enumerate(x):
        while old < i and value - x[old] > gap:
            ways, pairs = born[old]
            free_ways += ways
            free_sum += pairs
            open_ways -= ways
            open_sum -= pairs
            old += 1
        born.append((free_ways, free_sum))
        check = 0
        for j in range(old, i + 1):
            if value - x[j] <= gap:
                check += born[j][0]
        free_ways, free_sum, open_ways, open_sum = (
            (free_ways + open_ways) % MOD, (free_sum + open_sum + open_ways) % MOD,
            (open_ways + free_ways) % MOD, (open_sum + free_sum) % MOD)  # viz: take
    return (free_sum + open_sum) % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(total_pairs(data[2:], data[1]))


main()
