import heapq
import sys


def best_trek(k, v, p, w):
    # tries every last camp, then adds the best neighbouring camp one at a time
    n = len(v)
    kids = [[] for _ in range(n)]
    for c in range(1, n):
        kids[p[c]].append(c)
    best = None
    for end in range(n):
        used = {0}
        total = v[0]
        c = end
        while c:
            used.add(c)
            total += v[c] - w[c]
            c = p[c]
        if len(used) > k:
            continue
        front = [(2 * w[c] - v[c], c) for u in used for c in kids[u] if c not in used]
        heapq.heapify(front)
        for _ in range(k - len(used)):
            cost, u = heapq.heappop(front)
            total -= cost
            used.add(u)
            for c in kids[u]:
                if c not in used:
                    heapq.heappush(front, (2 * w[c] - v[c], c))
        if best is None or total > best:
            best = total
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    v = data[2:2 + n]
    rest = data[2 + n:]
    p = [0] + [rest[2 * i] - 1 for i in range(n - 1)]
    w = [0] + [rest[2 * i + 1] for i in range(n - 1)]
    print(best_trek(k, v, p, w))


main()
