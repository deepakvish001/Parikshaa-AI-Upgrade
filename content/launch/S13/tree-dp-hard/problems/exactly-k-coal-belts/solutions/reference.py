import sys


def most_coal(n, k, up, sockets, tonnes):
    # up[i] and tonnes[i] for i = 2..n, sockets[i] for i = 1..n. Return the most tonnes or -1.
    base = 1 << 16  # one number holds (value, belts): value * base + belts

    def solve(price):
        gains = [[] for _ in range(n + 1)]
        total = 0
        for v in range(n, 0, -1):
            free = sockets[v]
            if free == 0:
                continue
            mine = gains[v]
            if len(mine) >= free:
                mine.sort(reverse=True)
                held = sum(mine[:free - 1])
                whole = held + mine[free - 1]
            else:
                held = whole = sum(mine)
            total += whole
            if v > 1:
                gain = (tonnes[v] - price) * base + 1 + held - whole
                if gain > 0:
                    gains[up[v]].append(gain)
        return total // base, total % base

    low = -sum(tonnes) - 1  # at this price the number of belts is as large as it can be
    high = max(tonnes) + 1  # at this price no belt is worth it
    value, belts = solve(low)
    if belts < k:
        return -1
    while high - low > 1:
        price = (low + high) // 2
        now, belts = solve(price)  # viz: try
        if belts >= k:
            low, value = price, now
        else:
            high = price
    return value + low * k


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    sockets = [0] + data[2:n + 2]
    up = [0, 0] + data[n + 2:2 * n + 1]
    tonnes = [0, 0] + data[2 * n + 1:]
    print(most_coal(n, k, up, sockets, tonnes))


main()
