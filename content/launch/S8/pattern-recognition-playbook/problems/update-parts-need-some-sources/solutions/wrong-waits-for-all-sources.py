import sys
import heapq


def finish_time(t, k, sources):
    n = len(t)
    waiting = [[] for _ in range(n)]
    for i, src in enumerate(sources):
        for s in src:
            waiting[s - 1].append(i)
    need = [len(src) if x else 0 for x, src in zip(k, sources)]
    heap = [(t[i], i) for i in range(n) if need[i] == 0]
    heapq.heapify(heap)
    finished, last = 0, 0
    while heap:
        time, part = heapq.heappop(heap)
        finished, last = finished + 1, time  # viz: done
        for other in waiting[part]:
            need[other] -= 1
            if need[other] == 0:
                heapq.heappush(heap, (time + t[other], other))
    return last if finished == n else -1


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n = next(d)
    t, k, sources = [], [], []
    for _ in range(n):
        t.append(next(d))
        k.append(next(d))
        sources.append([next(d) for _ in range(next(d))])
    print(finish_time(t, k, sources))


main()
