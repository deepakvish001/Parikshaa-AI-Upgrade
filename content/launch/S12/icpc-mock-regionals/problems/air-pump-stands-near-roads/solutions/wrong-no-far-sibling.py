import sys


def cheapest_stands(n, cost, parent):
    # cost[1..n] and parent[2..n]. Return the smallest total cost.
    big = 10**15
    under_stand = [0] * (n + 1)
    free = [0] * (n + 1)
    extra = [big] * (n + 1)
    under_near = [0] * (n + 1)
    under_far = [0] * (n + 1)
    for v in range(n, 0, -1):
        has = cost[v] + under_stand[v]
        by_child = min(big, free[v] + extra[v])
        by_parent = under_near[v]
        far = min(big, under_far[v])  # viz: calc
        if v > 1:
            p = parent[v]
            open_best = min(has, by_child, far)
            under_stand[p] += min(has, by_child, by_parent)
            open_best = min(has, by_child)
            free[p] += open_best
            extra[p] = min(extra[p], has - open_best)
            under_near[p] += min(by_child, far)
            under_far[p] = min(big, under_far[p] + by_child)
    return min(has, by_child, far)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    cost = [0] + data[1:n + 1]
    parent = [0, 0] + data[n + 1:]
    print(cheapest_stands(n, cost, parent))


main()
