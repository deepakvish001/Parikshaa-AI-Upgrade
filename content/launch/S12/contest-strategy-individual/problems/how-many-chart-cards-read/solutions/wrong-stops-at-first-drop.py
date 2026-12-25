import sys


def plan_reading(limit, read, solve):
    n = len(read)
    order = sorted(range(n), key=lambda i: (solve[i], i))
    rank = [0] * n
    for place, i in enumerate(order):
        rank[i] = place
    size = 1
    while size < n:
        size *= 2
    cnt = [0] * (2 * size)
    total = [0] * (2 * size)
    pen = [0] * (2 * size)
    best = (0, 0, 0)
    clock = 0
    for k in range(1, n + 1):
        clock += read[k - 1]
        v = size + rank[k - 1]
        cnt[v] = 1
        total[v] = pen[v] = solve[k - 1]
        v //= 2
        while v:
            a, b = 2 * v, 2 * v + 1
            cnt[v] = cnt[a] + cnt[b]
            total[v] = total[a] + total[b]
            pen[v] = pen[a] + pen[b] + total[a] * cnt[b]
            v //= 2
        left = limit - clock
        if left < 0:
            break
        v, count, used, cost = 1, 0, 0, 0
        while v < size:
            v *= 2
            if used + total[v] <= left:
                cost += pen[v] + used * cnt[v]
                count += cnt[v]
                used += total[v]
                v += 1
        if used + total[v] <= left:
            cost += pen[v] + used * cnt[v]
            count += cnt[v]
        cost += count * clock  # viz: card
        if count < best[0]:
            break
        if count and (count > best[0] or (count == best[0] and cost < best[1])):
            best = (count, cost, k)
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit = data[:2]
    print(*plan_reading(limit, data[2::2], data[3::2]))


main()
