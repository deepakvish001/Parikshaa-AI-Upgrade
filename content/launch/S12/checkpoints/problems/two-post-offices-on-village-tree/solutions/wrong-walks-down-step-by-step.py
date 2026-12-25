import sys


def cheapest_two(n, w, parent, length):
    # arrays are indexed 1..n (parent and length from 2). Return the smallest cost.
    total_in = [0] + w[1:]
    down = [0] * (n + 1)
    heavy = [0] * (n + 1)
    second = [0] * (n + 1)
    kids = [[] for _ in range(n + 1)]
    for v in range(n, 1, -1):
        p = parent[v]
        total_in[p] += total_in[v]
        down[p] += down[v] + total_in[v] * length[v]
        kids[p].append(v)
        if not heavy[p] or total_in[v] > total_in[heavy[p]]:
            second[p] = heavy[p]
            heavy[p] = v
        elif not second[p] or total_in[v] > total_in[second[p]]:
            second[p] = v
    total = total_in[1]
    dist = [0] * (n + 1)
    everyone = [0] * (n + 1)
    everyone[1] = down[1]
    for v in range(2, n + 1):
        dist[v] = dist[parent[v]] + length[v]
        everyone[v] = everyone[parent[v]] + (total - 2 * total_in[v]) * length[v]
    order = []
    level = [0] * (n + 1)
    stack = [1]
    while stack:
        v = stack.pop()
        order.append(v)
        for c in kids[v]:
            level[c] = level[v] + 1
            if c != heavy[v]:
                stack.append(c)
        if heavy[v]:
            stack.append(heavy[v])
    pos = [0] * (n + 1)
    end = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        v = order[i]
        pos[v] = i
        end[v] = end[heavy[v]] if heavy[v] else i + 1
    falling = [-total_in[v] for v in order]
    path = []
    above = []
    best = None
    for v in order:
        del path[level[v]:]
        del above[level[v]:]
        path.append(v)
        above.append(-total_in[v])
        if v == 1:
            continue
        mine = total_in[v]
        low = v
        while heavy[low] and 2 * total_in[heavy[low]] > mine:
            low = heavy[low]
        cost = everyone[low] - (everyone[v] - down[v]) - (total - mine) * (dist[low] - dist[v])  # viz: below
        rest = total - mine
        i = bisect_left(above, -((total + mine) // 2), 0, level[v]) - 1
        a = path[i]
        c = second[a] if heavy[a] == path[i + 1] else heavy[a]
        high = a
        if c and 2 * total_in[c] > rest:
            high = order[bisect_left(falling, -(rest // 2), pos[c], end[c]) - 1]
        cost += everyone[high] - down[v] - mine * (dist[v] + dist[high] - 2 * dist[a])
        if best is None or cost < best:
            best = cost  # viz: better
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    w = [0] + data[1:n + 1]
    parent = [0, 0] + data[n + 1::2]
    length = [0, 0] + data[n + 2::2]
    print(cheapest_two(n, w, parent, length))


from bisect import bisect_left

main()
