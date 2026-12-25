import sys
import heapq


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    heap = []
    for i in range(n):
        a, c, r = (int(x) for x in data[2 + 3 * i: 5 + 3 * i])
        heap.append((a, 0, a, c, r))
    heapq.heapify(heap)
    for _ in range(k - 1):
        t, done, a, c, r = heapq.heappop(heap)
        done += 1
        step = a + (r if done % c == 0 else 0)
        heapq.heappush(heap, (t + step, done, a, c, r))
    print(heap[0][0])


main()
