import heapq
import sys

# Wrong: among jobs with equal priority it runs the smaller id first, forgetting the
# "earlier arrival first" rule. Ids are given in any order, not in order of arrival.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + 3 * n:3]]
d = [int(x) for x in data[2:2 + 3 * n:3]]
p = [int(x) for x in data[3:3 + 3 * n:3]]
order = sorted(range(n), key=lambda x: (a[x], x))
heap = []
t = ptr = wait = 0
done = []
while len(done) < n:
    if not heap and a[order[ptr]] > t:
        t = a[order[ptr]]
    while ptr < n and a[order[ptr]] <= t:
        j = order[ptr]
        heapq.heappush(heap, (-p[j], j))
        ptr += 1
    negp, i = heapq.heappop(heap)
    wait += t - a[i]
    t += d[i]
    done.append(i + 1)
print(" ".join(map(str, done)))
print(wait)
