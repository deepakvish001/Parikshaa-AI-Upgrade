import sys


def extra_minutes(n, parent, t, c):
    # parent[i], t[i], c[i] describe the road of place i, for i = 2..n. Return the least total, or -1.
    low = [0] * (n + 1)
    high = [10**18] * (n + 1)
    has_child = [False] * (n + 1)
    for i in range(n, 0, -1):
        if not has_child[i]:
            high[i] = 0
        if low[i] > high[i]:
            return -1
        if i > 1:
            p = parent[i]
            has_child[p] = True
            low[p] = max(low[p], low[i] + t[i])  # viz: up
            high[p] = 10**18
    at = [0] * (n + 1)
    at[1] = low[1]
    total = 0
    for i in range(2, n + 1):
        p = parent[i]
        at[i] = low[i]
        if at[p] - at[i] - t[i] > c[i]:
            return -1
        total += at[p] - at[i] - t[i]  # viz: down
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    parent, t, c = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    k = 1
    for i in range(2, n + 1):
        parent[i], t[i], c[i] = int(data[k]), int(data[k + 1]), int(data[k + 2])
        k += 3
    print(extra_minutes(n, parent, t, c))


main()
