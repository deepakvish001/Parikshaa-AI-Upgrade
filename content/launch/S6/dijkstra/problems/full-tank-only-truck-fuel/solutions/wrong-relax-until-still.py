import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, cap = data[:3]
    price = [0] + data[3:3 + n]
    roads = [data[3 + n + 3 * i:6 + n + 3 * i] for i in range(m)]
    big = 10**18
    money = [[big] * (cap + 1) for _ in range(n + 1)]
    money[1][0] = 0
    changed = True
    while changed:
        changed = False
        for u in range(1, n + 1):
            for f in range(cap):
                x = money[u][f] + price[u] * (cap - f)
                if x < money[u][cap]:
                    money[u][cap] = x
                    changed = True
        for a, b, w in roads:
            for u, v in ((a, b), (b, a)):
                for f in range(w, cap + 1):
                    if money[u][f] < money[v][f - w]:
                        money[v][f - w] = money[u][f]
                        changed = True
    best = min(money[n])
    print(-1 if best == big else best)


main()
