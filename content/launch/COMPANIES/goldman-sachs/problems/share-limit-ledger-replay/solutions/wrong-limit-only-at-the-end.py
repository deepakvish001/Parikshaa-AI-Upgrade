import sys


def replay_ledger(limit, orders, requests):
    size = 1
    while size < len(orders):
        size *= 2
    add = [0] * (2 * size)
    low = [0] * (2 * size)
    high = [limit] * (2 * size)

    def join(node):
        a, b = 2 * node, 2 * node + 1
        shift, floor, roof = add[b], low[b], high[b]
        add[node] = add[a] + shift
        low[node] = min(roof, max(floor, low[a] + shift))
        high[node] = min(roof, max(floor, high[a] + shift))

    add[size:size + len(orders)] = orders
    for node in range(size - 1, 0, -1):
        join(node)  # viz: join
    answers = []
    for kind, first, second, third in requests:
        if kind == 1:
            orders[first - 1] = second
            node = size + first - 1
            add[node] = second
            node //= 2
            while node:
                join(node)
                node //= 2
            continue
        left, right = first - 1 + size, second + size
        holding = third
        later = []
        while left < right:
            if left & 1:
                holding = min(high[left], max(low[left], holding + add[left]))
                left += 1
            if right & 1:
                right -= 1
                later.append(right)
            left //= 2
            right //= 2
        for node in reversed(later):
            holding = min(high[node], max(low[node], holding + add[node]))
        answers.append(min(limit, max(0, third + sum(orders[first - 1:second]))))
    return answers


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, q, limit = next(d), next(d), next(d)
    orders = [next(d) for _ in range(n)]
    requests = []
    for _ in range(q):
        kind = next(d)
        if kind == 1:
            requests.append((1, next(d), next(d), 0))
        else:
            requests.append((2, next(d), next(d), next(d)))
    for answer in replay_ledger(limit, orders, requests):
        print(answer)


main()
