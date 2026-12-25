import sys


def fewest_turns(n, k, arrows):
    # arrows holds pairs (a, b): the arrow of that corridor points from a to b. Return the fewest repaints.
    near = [[] for _ in range(n + 1)]
    for a, b in arrows:
        near[a].append((b, 0))  # seen from a, the child b is ahead
        near[b].append((a, 1))
    parent = [0] * (n + 1)
    way = [0] * (n + 1)
    order = [1]
    for u in order:
        for v, turned in near[u]:
            if v != parent[u]:
                parent[v] = u
                way[v] = turned
                order.append(v)
    cost = [None] * (n + 1)
    far = 10 ** 9
    size = k + 1
    for v in reversed(order):
        if cost[v] is None:
            cost[v] = [0] * size
        if v == 1:
            break
        row = cost[v]
        below = [far] * size
        above = [far] * size
        for x in range(size):
            for y in range(size):
                if y < x and row[y] < below[x]:
                    below[x] = row[y]
                if y > x and row[y] < above[x]:
                    above[x] = row[y]
        if way[v] == 0:  # the arrow goes from the parent to v
            add = [x if x < y + 1 else y + 1 for x, y in zip(above, below)]
        else:
            add = [x if x < y + 1 else y + 1 for x, y in zip(below, above)]
        u = parent[v]
        cost[u] = add if cost[u] is None else [x + y for x, y in zip(cost[u], add)]  # viz: join
        cost[v] = None
    return min(cost[1])


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    nums = [int(x) for x in data[2:]]
    arrows = list(zip(nums[0::2], nums[1::2]))
    print(fewest_turns(n, k, arrows))


from itertools import accumulate
main()
