import sys


def battery_levels(v, cap, events):
    size = 1
    while size < len(v):
        size *= 2
    add = [0] * (2 * size)
    low = [0] * (2 * size)
    high = [cap] * (2 * size)

    def pull(node):
        left, right = 2 * node, 2 * node + 1
        add[node] = add[left] + add[right]
        low[node] = min(high[right], max(low[right], low[left] + add[right]))
        high[node] = min(high[right], max(low[right], high[left] + add[right]))

    add[size:size + len(v)] = v
    for node in range(size - 1, 0, -1):
        pull(node)
    levels = []
    for event in events:
        if event[0] == 1:
            node = size + event[1] - 1
            add[node] = event[2]  # viz: change
            node //= 2
            while node:
                pull(node)
                node //= 2
        else:
            level = event[3]
            left, right = size + event[1] - 1, size + event[2]
            first, last = [], []
            while left < right:
                if left % 2:
                    first.append(left)
                    left += 1
                if right % 2:
                    right -= 1
                    last.append(right)
                left //= 2
                right //= 2
            for node in first + last[::-1]:
                level = min(high[node], max(low[node], level + add[node]))
            levels.append(level)  # viz: ride
    return levels


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q, cap = next(data), next(data), next(data)
    v = [next(data) for _ in range(n)]
    events = []
    for _ in range(q):
        kind = next(data)
        events.append((kind,) + tuple(next(data) for _ in range(2 if kind == 1 else 3)))
    print(*battery_levels(v, cap, events), sep="\n")


main()
