import sys


def bells_heard(n, parent, length, reach):
    # parent[v], length[v] for v = 2..n and reach[v] for v = 1..n. Return the counts for villages 1..n.
    kids = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        kids[parent[v]].append(v)
    dist = [0] * (n + 1)
    order = [1]
    for v in order:
        for c in kids[v]:
            dist[c] = dist[v] + length[c]
            order.append(c)
    far = sorted(dist[1:])
    tree = [0] * (n + 1)
    active = 0
    slot = [0] * (n + 1)
    answer = [0] * (n + 1)
    stack = [1]
    while stack:
        v = stack.pop()
        if v < 0:
            i = slot[-v]
            active -= 1
            while i <= n:
                tree[i] -= 1
                i += i & -i
            continue
        if reach[v] >= 0:
            i = slot[v] = bisect.bisect_right(far, dist[v] + reach[v])
            active += 1
            while i <= n:
                tree[i] += 1
                i += i & -i
            stack.append(-v)
        short = 0
        i = bisect.bisect_right(far, dist[v])
        while i:
            short += tree[i]
            i &= i - 1
        answer[v] = active - short  # viz: hear
        stack.extend(kids[v])
    return answer[1:]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    parent = [0, 0] + [int(x) for x in data[1:n]]
    length = [0, 0] + [int(x) for x in data[n : 2 * n - 1]]
    reach = [0] + [int(x) for x in data[2 * n - 1 :]]
    print(*bells_heard(n, parent, length, reach))


import bisect

main()
