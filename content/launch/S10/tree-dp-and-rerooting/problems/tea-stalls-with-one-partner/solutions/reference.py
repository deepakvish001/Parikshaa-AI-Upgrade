import sys


def best_stalls(n, w, u, v):
    # w[1..n]; ropeway i joins u[i] and v[i]. Return (earning, stalls).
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
    big = 100000
    none = [0] * (n + 1)
    alone = [w[x] * big - 1 if x else 0 for x in range(n + 1)]
    gain = [-10**18] * (n + 1)
    for c in reversed(order[1:]):
        p = parent[c]
        paired = alone[c] + gain[c]
        none[p] += max(none[c], alone[c], paired)  # viz: skip
        gain[p] = max(gain[p], alone[c] - none[c])
        alone[p] += none[c]  # viz: open
    best = max(none[1], alone[1], alone[1] + gain[1])
    money = (best + big - 1) // big
    return money, money * big - best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    w = [0] + data[1:n + 1]
    rest = data[n + 1:]
    print(*best_stalls(n, w, rest[0::2], rest[1::2]))


main()
