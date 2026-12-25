import sys


def plan_sittings(k, house, rules):
    # house[i] is the house of bill i + 1; rules holds (u, v). Return (days, first) or None.
    n = len(house)
    after = [[] for _ in range(n)]
    waiting = [0] * n
    for u, v in rules:
        after[u - 1].append(v - 1)
        waiting[v - 1] += 1
    order = [b for b in range(n) if waiting[b] == 0]
    for u in order:
        for v in after[u]:
            waiting[v] -= 1
            if waiting[v] == 0:
                order.append(v)
    if len(order) < n:
        return None
    best = None
    for first in range(1, k + 1):
        day = [0] * n
        last = 0
        for u in order:
            ready = day[u]
            day[u] = ready + (house[u] - first - ready) % k  # viz: bill
            last = max(last, day[u])
            for v in after[u]:
                if day[u] + 1 > day[v]:
                    day[v] = day[u] + 1
        if best is None or last + 1 < best[0]:
            best = (last + 1, first)
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    house = data[3:3 + n]
    rules = [(data[i], data[i + 1]) for i in range(3 + n, len(data), 2)]
    answer = plan_sittings(k, house, rules)
    if answer is None:
        print(-1)
    else:
        print(*answer)


main()
