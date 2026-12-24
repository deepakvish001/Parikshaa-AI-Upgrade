import sys


def best_breaks(n, w, r, joy):
    taken = [0] * n
    for i in sorted(range(n), key=lambda x: -joy[x]):
        taken[i] = 1
        if any(sum(taken[s:s + w]) > r for s in range(n - w + 1)):
            taken[i] = 0
    return sum(joy[i] for i in range(n) if taken[i])
    size = 1 << (w - 1)
    full = size - 1
    ones = [bin(mask).count("1") for mask in range(size)]
    dp = [-1] * size
    dp[0] = 0
    for i in range(n):
        new = [-1] * size
        for mask in range(size):
            value = dp[mask]
            if value < 0:
                continue
            study = mask << 1 & full
            if value > new[study]:
                new[study] = value
            if ones[mask] < r:
                off = (mask << 1 | 1) & full
                if value + joy[i] > new[off]:
                    new[off] = value + joy[i]
        dp = new  # viz: day
    return max(dp)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_breaks(data[0], data[1], data[2], data[3:]))


main()
