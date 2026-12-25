import sys


def best_price(n, parent, who, price):
    values = sorted({price[v] for v in range(1, n + 1) if who[v] == "M"})

    def possible(bar):
        win = [False] * (n + 1)
        need = [0] * (n + 1)
        total_need = [0] * (n + 1)
        least = [n + 1] * (n + 1)
        lost = [0] * (n + 1)
        total = 0
        for v in range(n, 0, -1):
            kind = who[v]
            if kind == "M":
                win[v] = price[v] >= bar
                need[v] = 1
                total += win[v]
            elif kind == "H":
                win[v] = lost[v] == 0
                need[v] = total_need[v]
            else:
                need[v] = least[v]
                win[v] = least[v] <= n
            p = parent[v]
            if v == 1:
                continue
            if win[v]:
                total_need[p] += need[v]
                if need[v] < least[p]:
                    least[p] = need[v]
            else:
                lost[p] += 1
        if win[1]:
            return True
        open_ = [False] * (n + 1)
        open_[1] = True
        cost = [0] * (n + 1)
        for v in range(2, n + 1):
            p = parent[v]
            if not open_[p] or win[v] or (who[p] == "H" and lost[p] > 1):
                continue
            c = cost[p] + (total_need[p] if who[p] == "H" else 0)
            open_[v], cost[v] = True, c  # viz: reach
            if who[v] == "M" and c < total:
                return True
        return False

    lo, hi = 0, len(values) - 1
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if possible(values[mid]):  # viz: try
            lo = mid
        else:
            hi = mid - 1
    return values[lo]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    parent = [0, 0] + [int(x) for x in data[1:n]]
    who = " " + data[n]
    price = [0] + [int(x) for x in data[n + 1:2 * n + 1]]
    print(best_price(n, parent, who, price))


main()
