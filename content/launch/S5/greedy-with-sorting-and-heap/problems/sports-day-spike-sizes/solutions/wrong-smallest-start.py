import heapq
import sys


def most_runners(lo, hi, sizes):
    # Wrong: sizes from small to large, and each pair goes to the open runner whose range STARTS
    # first (smallest lo), "who has waited longest". A runner with a narrow range that ends soon
    # can then miss out, while a runner with a wide range takes a pair he did not need.
    order = sorted(range(len(lo)), key=lambda i: lo[i])
    waiting = []
    p = 0
    matched = 0
    for s in sorted(sizes):
        while p < len(order) and lo[order[p]] <= s:
            heapq.heappush(waiting, (lo[order[p]], hi[order[p]]))
            p += 1
        while waiting and waiting[0][1] < s:
            heapq.heappop(waiting)
        if waiting:
            heapq.heappop(waiting)
            matched += 1
    return matched


data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    pos += 2
    lo = [0] * n
    hi = [0] * n
    for i in range(n):
        lo[i] = int(data[pos])
        hi[i] = int(data[pos + 1])
        pos += 2
    sizes = [int(x) for x in data[pos:pos + m]]
    pos += m
    out.append(str(most_runners(lo, hi, sizes)))
sys.stdout.write("\n".join(out) + "\n")
