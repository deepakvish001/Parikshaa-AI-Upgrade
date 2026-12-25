import sys


def best_balance(n, pairs):
    # pairs is a list of (u, v). Return the smallest difference, or -1.
    near = [[] for _ in range(n + 1)]
    for u, v in pairs:
        near[u].append(v)
        near[v].append(u)
    side = [0] * (n + 1)
    times = [0] * (n + 1)
    for start in range(1, n + 1):
        if side[start]:
            continue
        side[start] = 1
        group = [start]
        lean = 0
        for v in group:
            lean += side[v]  # viz: paint
            for w in near[v]:
                if not side[w]:
                    side[w] = -side[v]
                    group.append(w)
                elif side[w] == side[v]:
                    return -1
        times[abs(lean)] += 1
    table = [True] + [False] * n
    total = 0
    for value in range(1, n + 1):
        for _ in range(times[value]):
            total += value
            for s in range(total, value - 1, -1):
                if table[s - value]:
                    table[s] = True
    x = total // 2
    while not table[x]:
        x -= 1
    return total - 2 * x
    reach = 1
    for value in range(1, n + 1):
        left = times[value]
        total += value * left
        pack = 1
        while left:
            take = min(pack, left)
            reach |= reach << (take * value)
            left -= take
            pack *= 2
    low = reach & ((1 << (total // 2 + 1)) - 1)
    return total - 2 * (low.bit_length() - 1)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    print(best_balance(n, [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]))


main()
