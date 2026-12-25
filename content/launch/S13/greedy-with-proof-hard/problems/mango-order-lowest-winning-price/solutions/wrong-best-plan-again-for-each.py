import sys
import heapq


def total(groups, n, skip, bonus):
    heap = []
    for t in range(1, n + 1):
        for p, i in groups[t]:
            if i != skip:
                heapq.heappush(heap, p)
            elif bonus:
                heapq.heappush(heap, bonus)
        while len(heap) > t:
            heapq.heappop(heap)
    return sum(heap)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    groups = [[] for _ in range(n + 1)]
    for i in range(n):
        groups[min(n, data[1 + 2 * i])].append((data[2 + 2 * i], i))
    big = 10**12
    answer = []
    for i in range(n):
        answer.append(total(groups, n, i, 0) - (total(groups, n, i, big) - big))
    print(*answer)


main()
