import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    posts = data[3:3 + k]
    adj = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = data[3 + k + 3 * i:6 + k + 3 * i]
        adj[u].append((v, w))
        adj[v].append((u, w))
    wanted = set(posts)
    answer = []
    for s in posts:
        far = {s: 0}
        heap = [(0, s)]
        found = -1
        while heap:
            d, u = heapq.heappop(heap)
            if d != far[u]:
                continue
            if u != s and u in wanted:
                found = d
                break
            for v, w in adj[u]:
                if d + w < far.get(v, d + w + 1):
                    far[v] = d + w
                    heapq.heappush(heap, (d + w, v))
        answer.append(found)
    print(*answer)


import heapq

main()
