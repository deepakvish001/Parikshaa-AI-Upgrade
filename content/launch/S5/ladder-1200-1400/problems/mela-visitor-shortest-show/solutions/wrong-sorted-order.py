import sys
import heapq

# Bug: answers the visitors after sorting them by time, and prints the answers in that sorted order
# instead of the order of the input.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
shows = sorted((int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n))
times = sorted(int(v) for v in data[2 + 2 * n:2 + 2 * n + q])
heap = []
k = 0
out = []
for t in times:
    while k < n and shows[k][0] <= t:
        l, r = shows[k]
        heapq.heappush(heap, (r - l + 1, r))
        k += 1
    while heap and heap[0][1] < t:
        heapq.heappop(heap)
    out.append(heap[0][0] if heap else -1)
print("\n".join(map(str, out)))
