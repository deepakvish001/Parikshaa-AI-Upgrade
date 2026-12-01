import sys
from collections import deque


def count_steady(v, d):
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
            # BUG: removes the front when its VALUE equals the leaving reading. The deques keep only
            # the newest of equal values, so the front may be a later reading that is still inside.
            if v[hi[0]] == v[left]:
                hi.popleft()
            if v[lo[0]] == v[left]:
                lo.popleft()
            left += 1
        total += r - left + 1
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n, d = int(data[0]), int(data[1])
    v = [int(x) for x in data[2:2 + n]]
    print(count_steady(v, d))


main()
