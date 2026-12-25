import sys


def best_profit(v, w, lo, hi):
    half = 1 << (w - 1)
    ones = [bin(m).count("1") for m in range(2 * half)]
    dp = [None] * half
    dp[0] = 0
    for i in range(len(v)):
        new = [None] * half
        for mask in range(half):
            if dp[mask] is None:
                continue
            for bit in (0, 1):
                block = mask * 2 + bit
                if i >= w - 1 and not lo <= ones[block] <= hi:
                    continue
                key = block & (half - 1)
                total = dp[mask] + bit * v[i]
                if new[key] is None or total > new[key]:
                    new[key] = total
        dp = new  # viz: night
    return max(x for x in dp if x is not None)


def main():
    data = sys.stdin.read().split()
    n, w, lo, hi = map(int, data[:4])
    v = [int(x) for x in data[4:]]
    print(best_profit(v, w, lo, hi))


main()
