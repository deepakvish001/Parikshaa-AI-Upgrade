import sys
from collections import deque


def shortest_steep(h, d):
    # The shortest run l..r with max(h[l..r]) - min(h[l..r]) >= d, or -1.
    # Two pointers: for each right end r, move left forward while the run l..r is still steep,
    # recording its length each time. hi keeps indices with falling heights (front = highest),
    # lo keeps indices with rising heights (front = lowest).
    hi = deque()
    lo = deque()
    best = -1
    l = 0
    for r in range(len(h)):
        while hi and h[hi[-1]] <= h[r]:
            hi.pop()
        hi.append(r)
        while lo and h[lo[-1]] >= h[r]:
            lo.pop()
        lo.append(r)
        while l <= r and h[hi[0]] - h[lo[0]] >= d:
            if best == -1 or r - l + 1 < best:
                best = r - l + 1  # viz: record
            if hi[0] == l:
                hi.popleft()
            if lo[0] == l:
                lo.popleft()
            l += 1  # viz: shrink
    return best


def main():
    data = sys.stdin.buffer.read().split()
    n, d = int(data[0]), int(data[1])
    h = [int(v) for v in data[2:2 + n]]
    print(shortest_steep(h, d))


main()
