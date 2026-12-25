import sys


def suspects(n, val, left, right):
    # Return (count, smallest_node).
    order, stack, node = [], [], 1
    while stack or node:
        while node:
            stack.append(node)
            node = left[node]
        node = stack.pop()
        order.append(node)
        node = right[node]
    a = [0] + [val[u] for u in order] + [10**9 + 1]
    total = sum(a[i] >= a[i + 1] for i in range(1, n))
    if total == 0:
        return 0, 0
    count, best = 0, n + 1
    for p in range(1, n + 1):
        near = sum(a[i] >= a[i + 1] and (i == p or i + 1 == p) for i in range(1, n))
        if near == total and a[p + 1] - a[p - 1] >= 2:  # viz: test
            count += 1
            best = min(best, order[p - 1])
    return (count, best) if count else (-1, -1)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])
    print(*suspects(n, val, left, right))


main()
