import sys
from heapq import heappush, heappop


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    customers = data[3:3 + n]
    kitchens = data[3 + n:3 + n + k]
    rest = data[3 + n + k:]
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = rest[3 * i:3 * i + 3]
        out[u].append((v, w))
    far = 10**12

    def times(closed):
        best = [far] * (n + 1)
        heap = []
        for x in kitchens:
            if x != closed:
                best[x] = 0
                heap.append((0, x))
        heap.sort()
        while heap:
            d, v = heappop(heap)
            if d > best[v]:
                continue
            for u, w in out[v]:
                if d + w < best[u]:
                    best[u] = d + w
                    heappush(heap, (d + w, u))
        return best

    before = times(0)
    answer = None
    for closed in kitchens:
        after = times(closed)
        stranded = extra = 0
        for v in range(1, n + 1):
            if before[v] < far:
                if after[v] == far:
                    stranded += customers[v - 1]
                else:
                    extra += customers[v - 1] * (after[v] - before[v])
        key = (stranded, extra, -closed)
        if answer is None or key > answer:
            answer = key
    print(-answer[2], answer[0], answer[1])


main()
