import sys


def tidy_branch(n, val, left, right):
    # Return (size, top_node).
    order = [1]
    for u in order:
        for c in (left[u], right[u]):
            if c:
                order.append(c)
    good = [True] * (n + 1)
    size = [0] * (n + 1)
    low, high = val[:], val[:]
    best, top = 0, 0
    for u in reversed(order):
        l, r = left[u], right[u]
        if l:
            good[u] = good[l] and high[l] < val[u]
            low[u] = min(low[u], low[l])
            high[u] = max(high[u], high[l])
        if r:
            good[u] = good[u] and good[r] and low[r] > val[u]
            low[u] = min(low[u], low[r])
            high[u] = max(high[u], high[r])
        size[u] = 1 + size[l] + size[r]
        if good[u] and high[u] - low[u] + 1 == size[u]:  # viz: joint
            if size[u] > best or (size[u] == best and u < top):
                best, top = size[u], u
    return best, top


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])
    print(*tidy_branch(n, val, left, right))


main()
