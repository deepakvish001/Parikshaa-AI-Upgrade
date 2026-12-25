import sys


def fitting_places(n, a, b, v, d):
    # Lane j joins a[j] and b[j]; tip i says crossing v[i] is d[i] minutes away. Return (count, smallest).
    near = [[] for _ in range(n + 1)]
    for x, y in zip(a, b):
        near[x].append(y)
        near[y].append(x)
    far = 10**9
    top = [-far] * (n + 1)
    second = [-far] * (n + 1)
    low = [far] * (n + 1)
    for x, minutes in zip(v, d):
        top[x] = max(top[x], -minutes)
        low[x] = min(low[x], -minutes)
    parent = [0] * (n + 1)
    order = [1]
    for x in order:
        for y in near[x]:
            if y != parent[x]:
                parent[y] = x
                order.append(y)
    down = top[:]
    for x in reversed(order[1:]):
        p = parent[x]
        value = down[x] + 1
        if value > down[p]:
            second[p] = down[p]
            down[p] = value
        elif value > second[p]:
            second[p] = value
        low[p] = min(low[p], low[x] + 1)
    best = down[:]
    for x in order[1:]:
        p = parent[x]
        other = second[p] if down[p] == down[x] + 1 else down[p]
        other += 1  # viz: up
        if other > best[x]:
            second[x] = best[x]
            best[x] = other
        elif other > second[x]:
            second[x] = other
        down[x] = best[x]
        low[x] = min(low[x], low[p] + 1)
    good = [x for x in range(1, n + 1) if best[x] == 0 and low[x] == 0]
    return len(good), good[0] if good else 0


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    nums = [int(x) for x in data[2:]]
    lanes = nums[: 2 * (n - 1)]
    tips = nums[2 * (n - 1) :]
    print(*fitting_places(n, lanes[0::2], lanes[1::2], tips[0::2], tips[1::2]))


main()
