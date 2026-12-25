import sys


def longest_prefix(n, rules):
    # rules is a list of (u, v) in list order. Return (k, order).
    def order_for(k, smallest):
        after = [[] for _ in range(n + 1)]
        waiting = [0] * (n + 1)
        for u, v in rules[:k]:
            after[u].append(v)
            waiting[v] += 1
        ready = [x for x in range(1, n + 1) if waiting[x] == 0]
        order = []
        while ready:
            spot = heapq.heappop(ready) if smallest else ready.pop()
            order.append(spot)  # viz: visit
            for v in after[spot]:
                waiting[v] -= 1
                if waiting[v] == 0:
                    if smallest:
                        heapq.heappush(ready, v)
                    else:
                        ready.append(v)
        return order

    def acyclic(k):
        after = [[] for _ in range(n + 1)]
        waiting = [0] * (n + 1)
        for u, v in rules[:k]:
            after[u].append(v)
            waiting[v] += 1
        ready = [x for x in range(1, n + 1) if waiting[x] == 0]
        for spot in ready:
            for v in after[spot]:
                waiting[v] -= 1
                if waiting[v] == 0:
                    ready.append(v)
        return len(ready) == n

    low, high = 0, len(rules)
    while low < high:
        mid = (low + high + 1) // 2
        if acyclic(mid):
            low = mid
        else:
            high = mid - 1
    return min(low + 1, len(rules)), order_for(low, True)


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rules = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    k, order = longest_prefix(n, rules)
    print(k)
    print(*order)


import heapq

main()
