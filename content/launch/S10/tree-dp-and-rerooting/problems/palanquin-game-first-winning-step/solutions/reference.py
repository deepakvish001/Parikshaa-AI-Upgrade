import sys


def first_winning_step(n, u, v):
    # Road i joins u[i] and v[i]. Return a list: the answer for village 1..n.
    adj = [[] for _ in range(n + 1)]
    for a, b in zip(u, v):
        adj[a].append(b)
        adj[b].append(a)
    parent = [0] * (n + 1)
    order = [1]
    for x in order:
        for y in adj[x]:
            if y != parent[x]:
                parent[y] = x
                order.append(y)
    lose_below = [0] * (n + 1)
    for c in reversed(order[1:]):
        if lose_below[c] == 0:
            lose_below[parent[c]] += 1  # viz: down
    total = lose_below[:]
    parent_loses = [False] * (n + 1)
    for c in order[1:]:
        p = parent[c]
        others = total[p] - (1 if lose_below[c] == 0 else 0)
        if others == 0:
            parent_loses[c] = True
            total[c] += 1  # viz: up
    answer = []
    for s in range(1, n + 1):
        best = 0
        for y in adj[s]:
            loses = parent_loses[s] if y == parent[s] else lose_below[y] == 0
            if loses and (best == 0 or y < best):
                best = y
        answer.append(best)
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*first_winning_step(data[0], data[1::2], data[2::2]))


main()
