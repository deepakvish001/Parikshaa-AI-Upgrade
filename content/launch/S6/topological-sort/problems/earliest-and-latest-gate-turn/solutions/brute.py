import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rules = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    low = [n + 1] * (n + 1)
    high = [0] * (n + 1)
    order = []
    used = set()

    def build():
        if len(order) == n:
            for turn, g in enumerate(order, 1):
                low[g] = min(low[g], turn)
                high[g] = max(high[g], turn)
            return
        for g in range(1, n + 1):
            if g in used or any(v == g and u not in used for u, v in rules):
                continue
            used.add(g)
            order.append(g)
            build()
            order.pop()
            used.remove(g)

    build()
    for g in range(1, n + 1):
        print(low[g], high[g])


main()
