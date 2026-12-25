import sys
from bisect import bisect_left, bisect_right


def fine_ceilings(fines, asks):
    # asks: (l, r, target). Return the smallest ceiling for each, or -1.
    n = len(fines)
    size = 1
    while size < n:
        size *= 2
    order = sorted(range(n), key=fines.__getitem__)
    rolls = [[] for _ in range(2 * size)]
    paid = [[0] for _ in range(2 * size)]
    high = [fines[order[-1]]] * (2 * size)
    for k in range(n):
        rolls[size + k] = [order[k] + 1]
        high[size + k] = fines[order[k]]
    for v in range(size - 1, 0, -1):
        rolls[v] = sorted(rolls[2 * v] + rolls[2 * v + 1])
        high[v] = high[2 * v + 1]
    for v in range(1, 2 * size):
        total = 0
        for i in rolls[v]:
            total += fines[i - 1]
            paid[v].append(total)

    replies = []
    for l, r, target in asks:
        many = r - l + 1
        if paid[1][r] - paid[1][l - 1] < target:
            replies.append(-1)
            continue
        v, full, low = 1, 0, 0
        while v < size:
            v *= 2
            a, b = bisect_left(rolls[v], l), bisect_right(rolls[v], r)
            money = paid[v][b] - paid[v][a]
            if low + money + high[v] * (many - full - (b - a)) < target:
                full += b - a
                low += money  # viz: full
                v += 1
        rest = many - full
        replies.append((target - low + rest - 1) // rest)  # viz: cap
    return replies


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    fines = [next(data) for _ in range(n)]
    asks = [(next(data), next(data), next(data)) for _ in range(q)]
    print("\n".join(map(str, fine_ceilings(fines, asks))))


main()
