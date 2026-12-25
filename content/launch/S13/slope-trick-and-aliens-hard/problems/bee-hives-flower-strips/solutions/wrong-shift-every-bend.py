import sys
from heapq import heappop, heappush


def frame_moves(n, now, low, high):
    # low[i] and high[i] belong to hives i + 1 and i + 2. Return the least cost or -1.
    # a heap keeps (signed point - its shift, weight); the sign makes the inner bend the smallest
    heap, shift = [[], []], [0, 0]

    def lift(side, c, w):
        # put weight w at c, then hand the innermost weight w to the other heap (at a tie, the new one)
        src, dst = heap[side], heap[1 - side]
        both = shift[0] + shift[1]
        c -= shift[side]
        paid = got = 0
        while got < w and src and src[0][0] < c:
            key, have = heappop(src)
            take = min(have, w - got)
            got += take
            paid += take * (c - key)
            heappush(dst, (-key - both, take))
            if have > take:
                heappush(src, (key, have - take))
        if got:
            heappush(src, (c, got))
        if got < w:
            heappush(dst, (-c - both, w - got))
        return paid

    total = 0
    first, last = 0, 10**18  # the possible numbers of frames in this hive
    up = 0  # the heap that now holds the bends of the rising part
    for i in range(n):
        if i:
            first, last = max(0, low[i - 1] - last), high[i - 1] - first
            if first > last:
                return -1
            up = 1 - up
            heap[up] = [(k + high[i - 1], w) for k, w in heap[up]]
            heap[1 - up] = [(k - low[i - 1], w) for k, w in heap[1 - up]]
        total += lift(up, 0, 4 * n)
        total += lift(up, now[i], 1) + lift(1 - up, -now[i], 1)  # viz: hive
    return total


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    print(frame_moves(n, data[1:n + 1], data[n + 1:2 * n], data[2 * n:]))


main()
