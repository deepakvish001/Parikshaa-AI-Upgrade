import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    t, w, p = data[1::3], data[2::3], data[3::3]
    T = [0] + t
    W = [0] + w
    kids = [[] for _ in range(n + 1)]
    for i in range(1, n + 1):
        kids[p[i - 1]].append(i)
    for i in range(n, 0, -1):
        T[p[i - 1]] += T[i]
        W[p[i - 1]] += W[i]
    ready = [(-W[i] / T[i], i) for i in kids[0]]
    heapq.heapify(ready)
    now = loss = 0
    while ready:
        _, v = heapq.heappop(ready)
        now += t[v - 1]
        loss += w[v - 1] * now
        for k in kids[v]:
            heapq.heappush(ready, (-W[k] / T[k], k))
    print(loss)


import heapq
main()
