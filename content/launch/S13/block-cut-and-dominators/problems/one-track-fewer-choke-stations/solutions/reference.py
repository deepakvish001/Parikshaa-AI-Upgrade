import sys


def walk(n, links, root):
    # depth-first walk without recursion: visiting order, parent, visiting time, low
    near = [[] for _ in range(n + 1)]
    for a, b in links:
        near[a].append(b)
        near[b].append(a)
    up, tin, order, stack = [0] * (n + 1), [0] * (n + 1), [root], [root]
    tin[root] = 1
    left = [iter(x) for x in near]
    while stack:
        v = stack[-1]
        for x in left[v]:
            if not tin[x]:
                order.append(x)
                tin[x] = len(order)
                up[x] = v
                stack.append(x)
                break
        else:
            stack.pop()
    # low[v]: the earliest time seen from the part of the walk below v
    low = tin[:]
    for v in reversed(order):
        for x in near[v]:
            if tin[x] < low[v]:
                low[v] = tin[x]
        p = up[v]
        if p and low[v] < low[p]:
            low[p] = low[v]
    return order, up, tin, low


def least_risk(n, w, links):
    # w[1..n] are the loads, links is a list of pairs (a, b). Return the smallest risk.
    order, up, tin, low = walk(n, links, 1)
    block = [0] * (n + 1)  # the block above a station, named by its first station
    parts = [1] * (n + 1)  # how many blocks meet at a station
    parts[1] = 0
    for v in order[1:]:
        p = up[v]
        if low[v] >= tin[p]:
            block[v] = v
            parts[p] += 1
        else:
            block[v] = block[p]
    total = sum(w[v] for v in range(1, n + 1) if parts[v] >= 2)
    first, second = [0] * (n + 1), [0] * (n + 1)  # the two best arms below a station
    inside = [0] * (n + 1)  # the best arm that enters a block from below
    best = 0
    for v in reversed(order):
        healed = w[v] if parts[v] == 2 else 0
        best = max(best, healed + first[v] + second[v])
        if v == 1:
            break
        arm, b = healed + first[v], block[v]
        best = max(best, inside[b] + arm)
        inside[b] = max(inside[b], arm)  # viz: arm
        if b == v:
            p, arm = up[v], inside[b]
            if arm > first[p]:
                first[p], second[p] = arm, first[p]
            elif arm > second[p]:
                second[p] = arm
    return total - best


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    w = [0] + data[2:n + 2]
    print(least_risk(n, w, list(zip(data[n + 2::2], data[n + 3::2]))))


main()
