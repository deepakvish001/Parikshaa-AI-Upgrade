import sys


def best_profit(n, worth, lanes):
    # lanes holds (u, v, cost). Return the largest profit.
    near = [[] for _ in range(n + 1)]
    for u, v, cost in lanes:
        near[u].append((v, cost))
        near[v].append((u, cost))
    up = [0] * (n + 1)
    pay = [0] * (n + 1)
    order = [1]
    for node in order:
        for other, cost in near[node]:
            if other != up[node]:
                up[other] = node
                pay[other] = cost
                order.append(other)
    closed = [0] * (n + 1)
    alone = [0] + list(worth)
    gain = [0] * (n + 1)
    for child in reversed(order[1:]):
        node = up[child]
        closed[node] += max(closed[child], alone[child] + gain[child])
        gain[node] = max(gain[node], alone[child] - pay[child] - closed[child])
        alone[node] += closed[child]  # viz: join
    return max(closed[1], alone[1] + gain[1])


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    worth = data[1:n + 1]
    rest = data[n + 1:]
    lanes = [(rest[i], rest[i + 1], rest[i + 2]) for i in range(0, len(rest), 3)]
    print(best_profit(n, worth, lanes))


main()
