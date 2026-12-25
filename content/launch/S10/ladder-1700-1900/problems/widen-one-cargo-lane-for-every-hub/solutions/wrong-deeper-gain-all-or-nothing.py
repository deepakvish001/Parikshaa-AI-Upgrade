import sys


def best_arrivals(a, lanes):
    n = len(a)
    near = [[] for _ in range(n)]
    for u, v, c in lanes:
        near[u - 1].append((v - 1, c))
        near[v - 1].append((u - 1, c))
    parent = [-1] * n
    room = [0] * n
    order = [0]
    for v in order:
        for to, c in near[v]:
            if to != parent[v]:
                parent[to] = v
                room[to] = c
                order.append(to)

    def through(waiting, deeper, cap):
        if waiting > cap:
            return waiting - cap
        return deeper if deeper <= cap - waiting else 0

    total = a[:]
    first = [0] * n
    second = [0] * n
    who = [-1] * n

    def offer(v, child, gain):
        if gain > first[v]:
            second[v] = first[v]
            first[v] = gain
            who[v] = child
        elif gain > second[v]:
            second[v] = gain

    for v in reversed(order[1:]):
        p = parent[v]
        total[p] += min(total[v], room[v])
        offer(p, v, through(total[v], first[v], room[v]))  # viz: up
    for v in order[1:]:
        p = parent[v]
        cap = room[v]
        behind = total[p] - min(total[v], cap)
        other = second[p] if who[p] == v else first[p]
        total[v] += min(behind, cap)
        offer(v, p, through(behind, other, cap))  # viz: down
    return [total[v] + first[v] for v in range(n)]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    rest = data[n + 1:]
    lanes = list(zip(rest[0::3], rest[1::3], rest[2::3]))
    print(*best_arrivals(data[1:n + 1], lanes))


main()
