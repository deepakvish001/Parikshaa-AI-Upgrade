import sys


def meeting_village(n, k, people, u, v, length):
    # people[1..n]; road i joins u[i] and v[i], length[i] km. Return (village, cost).
    adj = [[] for _ in range(n + 1)]
    for a, b, w in zip(u, v, length):
        adj[a].append((b, w))
        adj[b].append((a, w))
    parent = [0] * (n + 1)
    up = [0] * (n + 1)
    order = [1]
    for x in order:
        for y, w in adj[x]:
            if y != parent[x]:
                parent[y] = x
                up[y] = w
                order.append(y)
    below = people[:]
    cost = [0] * (n + 1)
    for x in reversed(order[1:]):
        below[parent[x]] += below[x]
        cost[1] += up[x] * ((below[x] + k - 1) // k)  # viz: gather
    total = below[1]
    best = 1
    for x in order[1:]:
        cost[x] = cost[parent[x]] + up[x] * ((total - below[x] + k - 1) // k - (below[x] + k - 1) // k)  # viz: move
        if cost[x] < cost[best] or (cost[x] == cost[best] and x < best):
            best = x
    return best, cost[best]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    people = [0] + data[2:2 + n]
    rest = data[2 + n:]
    print(*meeting_village(n, k, people, rest[0::3], rest[1::3], rest[2::3]))


main()
