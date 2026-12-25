import sys


def lowest_office(n, left, right):
    # left[u], right[u] are the offices below u (0 = none). Return (office, depth).
    order = [1]
    for u in order:
        for v in (left[u], right[u]):
            if v:
                order.append(v)
    height = [0] * (n + 1)
    chosen = [0] * (n + 1)
    for u in reversed(order):
        a, b = left[u], right[u]
        if height[a] > height[b]:
            chosen[u] = chosen[a]
        elif height[b] > height[a]:
            chosen[u] = chosen[b]
        else:
            chosen[u] = u
        height[u] = 1 + max(height[a], height[b])  # viz: up
    return chosen[1], height[1] - 1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    left = [0] + [int(x) for x in data[1:2 * n + 1:2]]
    right = [0] + [int(x) for x in data[2:2 * n + 2:2]]
    print(*lowest_office(n, left, right))


main()
