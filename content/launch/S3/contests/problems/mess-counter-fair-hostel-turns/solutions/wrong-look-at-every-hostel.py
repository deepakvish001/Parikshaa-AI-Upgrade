import sys
from heapq import heappush, heappop
from collections import deque


def serve_minutes(a, h):
    n = len(a)
    lines = [deque() for _ in range(n + 1)]
    plates = [0] * (n + 1)
    heap = []
    answer = [0] * n
    t = 0
    i = 0
    while i < n or heap:
        if not heap:
            t = max(t, a[i])
        while i < n and a[i] <= t:
            g = h[i]
            lines[g].append(i)
            if len(lines[g]) == 1:
                heappush(heap, (plates[g], i))
            i += 1
        s = min((plates[g], lines[g][0]) for g in range(n + 1) if lines[g])[1]
        heap.remove((plates[h[s]], s))
        g = h[s]
        lines[g].popleft()
        answer[s] = t  # viz: plate
        plates[g] += 1
        if lines[g]:
            heappush(heap, (plates[g], lines[g][0]))
        t += 1
    return answer


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1::2]]
    h = [int(x) for x in data[2::2]]
    print(*serve_minutes(a, h))


main()
