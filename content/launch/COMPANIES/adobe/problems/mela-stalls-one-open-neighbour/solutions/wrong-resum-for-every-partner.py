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
    kids = [[] for _ in range(n + 1)]
    for node in order[1:]:
        kids[up[node]].append(node)
    closed = [0] * (n + 1)
    alone = [0] * (n + 1)
    paired = [0] * (n + 1)
    for node in reversed(order):
        value = worth[node - 1]
        for c in kids[node]:
            closed[node] += max(closed[c], paired[c])
            value += closed[c]
        alone[node] = paired[node] = value
        for partner in kids[node]:
            total = worth[node - 1] + alone[partner] - pay[partner]
            for c in kids[node]:
                if c != partner:
                    total += closed[c]
            paired[node] = max(paired[node], total)
    return max(closed[1], paired[1])


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    worth = data[1:n + 1]
    rest = data[n + 1:]
    lanes = [(rest[i], rest[i + 1], rest[i + 2]) for i in range(0, len(rest), 3)]
    print(best_profit(n, worth, lanes))


main()
