import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    orders = sorted([tuple(data[1 + 3 * i:4 + 3 * i]) for i in range(n)], key=lambda o: o[1])
    best = [(0, 0)] * 5001  # money, orders taken as bits
    for i, (t, d, p) in enumerate(orders):
        for x in range(d, t - 1, -1):
            money = best[x - t][0] + p
            if money > best[x][0]:
                best[x] = (money, best[x - t][1] | 1 << i)
    money, taken = max(best, key=lambda b: b[0])
    spare = [p for i, (t, d, p) in enumerate(orders) if not taken >> i & 1 and t <= d]
    print(money + max(spare, default=0))


main()
