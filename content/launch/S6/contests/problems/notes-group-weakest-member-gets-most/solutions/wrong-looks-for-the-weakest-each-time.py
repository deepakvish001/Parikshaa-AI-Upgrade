import sys


def best_group(n, m, a, b, w):
    # pair i joins students a[i] and b[i] with w[i] pages (i = 0..m-1). Return (strength, students).
    near = [[] for _ in range(n + 1)]
    support = [0] * (n + 1)
    for i in range(m):
        x, y = a[i], b[i]
        near[x].append((y, w[i]))
        near[y].append((x, w[i]))
        support[x] += w[i]
        support[y] += w[i]
    heap = [(support[i], i) for i in range(1, n + 1)]
    heapq.heapify(heap)
    gone = [False] * (n + 1)
    best, size, left = -1, 0, n
    alive = set(range(1, n + 1))
    while left:
        u = min(alive, key=support.__getitem__)
        alive.remove(u)
        low = support[u]
        if low > best:
            best, size = low, left  # viz: record
        gone[u] = True
        left -= 1  # viz: remove
        for v, pages in near[u]:
            if not gone[v]:
                support[v] -= pages
                heapq.heappush(heap, (support[v], v))
    return best, size


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(*best_group(n, m, data[2::3], data[3::3], data[4::3]))


import heapq

main()
