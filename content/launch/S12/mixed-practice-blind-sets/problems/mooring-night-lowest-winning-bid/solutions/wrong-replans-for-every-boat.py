import sys


def plan_without(n, d, v, skip):
    order = sorted((i for i in range(n) if i != skip), key=lambda boat: -v[boat])
    free = list(range(n + 1))
    total = 0
    for i in order:
        night = min(d[i], n)
        while free[night] != night:
            free[night] = free[free[night]]
            night = free[night]
        if night:
            free[night] = night - 1
            total += v[i]
    return total


def lowest_bids(n, d, v):
    result = []
    for i in range(n):
        without = plan_without(n, d, v, i)
        order = sorted((j for j in range(n) if j != i), key=lambda boat: -v[boat])
        free = list(range(n + 1))
        free[min(d[i], n)] -= 1
        forced = 0
        for j in order:
            night = min(d[j], n)
            while free[night] != night:
                free[night] = free[free[night]]
                night = free[night]
            if night:
                free[night] = night - 1
                forced += v[j]
        result.append(without - forced)
    return result


def unused(n, d, v):
    # d[i] and v[i] belong to boat i, 0-indexed. Return the list of borders.
    cap = [min(x, n) for x in d]
    free = list(range(n + 1))
    taken = [False] * n
    count = [0] * (n + 1)
    low = [None] * (n + 1)
    for i in sorted(range(n), key=lambda boat: -v[boat]):
        night = cap[i]
        while free[night] != night:
            free[night] = free[free[night]]
            night = free[night]
        if night:
            free[night] = night - 1
            taken[i] = True  # viz: take
            count[cap[i]] += 1
            low[cap[i]] = v[i]
    full = [0] * (n + 1)
    cheapest = [0] * (n + 1)
    seen, small = 0, None
    for t in range(1, n + 1):
        seen += count[t]
        if low[t] is not None and (small is None or low[t] < small):
            small = low[t]
        full[t] = seen == t
        cheapest[t] = small
    first_full = [0] * (n + 1)
    nearest = 0
    for t in range(n, 0, -1):
        if full[t]:
            nearest = t
        first_full[t] = nearest
    reach = [0] * (n + 1)
    for i in range(n):
        if not taken[i]:
            t = first_full[cap[i]]
            reach[t] = max(reach[t], v[i])
    for t in range(n - 1, 0, -1):
        reach[t] = max(reach[t], reach[t + 1])
    result = [0] * n
    for i in range(n):
        if taken[i]:
            result[i] = reach[cap[i]]  # viz: kept
        else:
            result[i] = cheapest[first_full[cap[i]]]  # viz: left
    return result


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    d = [int(x) for x in data[1:n + 1]]
    v = [int(x) for x in data[n + 1:]]
    print(*lowest_bids(n, d, v))


main()
