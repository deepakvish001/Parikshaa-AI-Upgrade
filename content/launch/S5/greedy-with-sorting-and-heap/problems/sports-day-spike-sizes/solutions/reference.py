import heapq
import sys


def most_runners(lo, hi, sizes):
    # Go through the pairs from the smallest size up. A runner "opens" once the size reaches lo,
    # and stays useful until the size passes hi. Among the open runners, give the pair to the one
    # whose range ends first: a min-heap of hi.
    order = sorted(range(len(lo)), key=lambda i: lo[i])
    open_ends = []
    p = 0
    matched = 0
    for s in sorted(sizes):
        while p < len(order) and lo[order[p]] <= s:
            r = hi[order[p]]
            heapq.heappush(open_ends, r)  # viz: open
            p += 1
        while open_ends and open_ends[0] < s:
            heapq.heappop(open_ends)
        if open_ends:
            r = heapq.heappop(open_ends)
            matched += 1  # viz: match
    return matched


def main():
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


main()
