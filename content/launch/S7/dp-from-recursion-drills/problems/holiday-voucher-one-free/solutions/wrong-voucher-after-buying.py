import sys


def best_joy(n, b, v, cost, joy):
    # Buys the best set first and only then spends the voucher on the best activity left over.
    best = [(0, 0)] * (b + 1)
    for i, (c, j) in enumerate(zip(cost, joy)):
        for money in range(b, c - 1, -1):
            total, chosen = best[money - c]
            if total + j > best[money][0]:
                best[money] = (total + j, chosen | (1 << i))
    total, chosen = best[b]
    extra = [joy[i] for i in range(n) if cost[i] <= v and not chosen >> i & 1]
    return total + max(extra, default=0)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, b, v = data[0], data[1], data[2]
    print(best_joy(n, b, v, data[3::2], data[4::2]))


main()
