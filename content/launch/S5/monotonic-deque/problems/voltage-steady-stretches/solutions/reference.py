import sys
from collections import deque


def count_steady(v, d):
    # Count the stretches l..r with max - min <= d. For each right end r, the good left ends form one
    # block l0..r (shrinking a steady stretch keeps it steady), so we add r - l0 + 1. Two deques of
    # indices give the max (values falling) and the min (values rising) of v[l0..r].
    hi = deque()
    lo = deque()
    left = 0
    total = 0
    for r in range(len(v)):
        while hi and v[hi[-1]] <= v[r]:
            hi.pop()
        hi.append(r)
        while lo and v[lo[-1]] >= v[r]:
            lo.pop()
        lo.append(r)
        while v[hi[0]] - v[lo[0]] > d:
            left += 1  # the stretch left..r is too shaky: drop the oldest reading
            if hi[0] < left:
                hi.popleft()
            if lo[0] < left:
                lo.popleft()
        total += r - left + 1  # viz: count
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n, d = int(data[0]), int(data[1])
    v = [int(x) for x in data[2:2 + n]]
    print(count_steady(v, d))


main()
