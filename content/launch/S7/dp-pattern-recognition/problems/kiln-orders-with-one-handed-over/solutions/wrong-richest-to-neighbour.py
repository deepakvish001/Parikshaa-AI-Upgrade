import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    orders = [tuple(data[1 + 3 * i:4 + 3 * i]) for i in range(n)]
    can = [i for i in range(n) if orders[i][0] <= orders[i][1]]
    gift = max(can, key=lambda i: orders[i][2]) if can else -1
    best = [0] * 5001
    for t, d, p in sorted([orders[i] for i in range(n) if i != gift], key=lambda o: o[1]):
        for x in range(d, t - 1, -1):
            best[x] = max(best[x], best[x - t] + p)
    print(max(best) + (orders[gift][2] if gift >= 0 else 0))


main()
