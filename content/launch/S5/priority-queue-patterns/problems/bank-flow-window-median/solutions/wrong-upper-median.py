import heapq
import sys

# WRONG: for an even k it prints the UPPER of the two middle values; the statement asks for the lower one.


def window_medians(a, k):
    # Two heaps hold the window: lo (a max-heap, stored as (-value, -index)) keeps the smaller half and
    # hi (a min-heap of (value, index)) the larger half. Pairs (value, index) are all different, so the
    # order is total. A value that leaves the window is NOT removed from its heap at once (lazy deletion):
    # we only lower the count of live values on its side, and throw it away when it reaches a top.
    # lo_size and hi_size count live values; balance keeps lo_size == hi_size or hi_size + 1,
    # so the top of lo is the lower median.
    lo, hi = [], []
    lo_size = hi_size = 0
    start = 0  # the first index still inside the window
    out = []
    for i, x in enumerate(a):
        while lo and -lo[0][1] < start:
            heapq.heappop(lo)
        if lo_size > 0 and (x, i) < (-lo[0][0], -lo[0][1]):
            heapq.heappush(lo, (-x, -i))
            lo_size += 1
        else:
            heapq.heappush(hi, (x, i))
            hi_size += 1
        if i >= k:
            j = i - k  # this day leaves the window
            while lo and -lo[0][1] < start:
                heapq.heappop(lo)
            if lo_size > 0 and (a[j], j) <= (-lo[0][0], -lo[0][1]):
                lo_size -= 1
            else:
                hi_size -= 1
            start = j + 1
        while lo_size > hi_size + 1:
            while -lo[0][1] < start:
                heapq.heappop(lo)
            v, idx = heapq.heappop(lo)
            heapq.heappush(hi, (-v, -idx))
            lo_size -= 1
            hi_size += 1
        while lo_size < hi_size:
            while hi[0][1] < start:
                heapq.heappop(hi)
            v, idx = heapq.heappop(hi)
            heapq.heappush(lo, (-v, -idx))
            hi_size -= 1
            lo_size += 1
        if i >= k - 1:
            while -lo[0][1] < start:
                heapq.heappop(lo)
            med = -lo[0][0]
            if k % 2 == 0:
                while hi[0][1] < start:
                    heapq.heappop(hi)
                med = hi[0][0]  # WRONG: for an even window this is the upper middle value
            out.append(med)
    return out


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    lines = []
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        a = [int(x) for x in data[pos:pos + n]]
        pos += n
        lines.append(" ".join(map(str, window_medians(a, k))))
    sys.stdout.write("\n".join(lines) + "\n")


main()
