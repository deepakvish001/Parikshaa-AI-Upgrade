import sys


def least_sealing(n, up, w, gas):
    # up[i], w[i] for i = 2..n and gas[i] for i = 1..n. Return the least cost.
    bag = [{} for _ in range(n + 1)]
    off = [0] * (n + 1)
    top = [0] * (n + 1)
    total = 0
    for v in range(n, 0, -1):
        pull = top[v]
        if gas[v]:
            pull = max(0, bag[v].get(gas[v], 0) + off[v])
            bag[v] = {gas[v]: w[v]}
            off[v], top[v] = 0, w[v]
        elif top[v] > w[v]:
            off[v] -= top[v] - w[v]
            top[v] = w[v]
        total -= pull  # viz: take
        if v == 1:
            break
        p = up[v]
        total += top[v]
        if len(bag[v]) > len(bag[p]):
            bag[v], bag[p] = bag[p], bag[v]
            off[v], off[p] = off[p], off[v]
            top[v], top[p] = top[p], top[v]
        table, low, high = bag[p], off[p], top[p]
        for kind, raw in bag[v].items():
            if raw + off[v] > 0:
                now = max(0, table.get(kind, -low) + low) + raw + off[v]
                table[kind] = now - low
                high = max(high, now)
        top[p] = high
        bag[v] = None
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    gas = [0] + data[1:n + 1]
    up = [0, 0] + data[n + 1::2]
    w = [0, 0] + data[n + 2::2]
    print(least_sealing(n, up, w, gas))


main()
