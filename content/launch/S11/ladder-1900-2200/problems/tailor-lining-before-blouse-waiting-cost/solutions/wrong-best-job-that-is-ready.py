import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    t, w, p = data[1::3], data[2::3], data[3::3]
    kids = [[] for _ in range(n + 1)]
    for i in range(1, n + 1):
        kids[p[i - 1]].append(i)
    ready = [(-w[i - 1] / t[i - 1], i) for i in kids[0]]
    heapq.heapify(ready)
    now = loss = 0
    while ready:
        _, v = heapq.heappop(ready)
        now += t[v - 1]
        loss += w[v - 1] * now
        for k in kids[v]:
            heapq.heappush(ready, (-w[k - 1] / t[k - 1], k))
    print(loss)


import heapq
main()
