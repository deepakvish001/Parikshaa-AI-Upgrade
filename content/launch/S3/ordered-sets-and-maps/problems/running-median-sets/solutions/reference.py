import sys
from heapq import heappop, heappush

out = []


def clean(heap, gone, sign):
    # Pop tops that were struck off earlier (lazy deletion). sign is -1 for the low heap,
    # which stores negated values so that heapq gives the largest value first.
    while heap:
        v = sign * heap[0]
        c = gone.get(v, 0)
        if c == 0:
            return
        if c == 1:
            del gone[v]
        else:
            gone[v] = c - 1
        heappop(heap)


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    # Python has no multiset. low is a max-heap (values negated) with the smaller half, high is
    # a min-heap with the larger half. A removed value is only counted in gone_low or gone_high
    # and leaves its heap when it reaches the top. nlow and nhigh count the live values:
    # nlow == nhigh or nlow == nhigh + 1, so the top of low is the lower median.
    low, high = [], []
    gone_low, gone_high = {}, {}
    nlow = nhigh = 0
    pos = 1
    for _ in range(q):
        op = data[pos]
        if op == b"median":
            pos += 1
            clean(low, gone_low, -1)
            if nlow == 0:
                out.append("EMPTY")                                            # viz: empty
            else:
                med = -low[0]
                out.append(str(med))                                           # viz: median
            continue
        x = int(data[pos + 1])
        pos += 2
        clean(low, gone_low, -1)
        if op == b"add":
            if nlow == 0 or x <= -low[0]:
                heappush(low, -x)
                nlow += 1                                                      # viz: to-low
            else:
                heappush(high, x)
                nhigh += 1                                                     # viz: to-high
        else:
            # x is in the book. Every value in low is <= every value in high, so x <= max(low)
            # means a copy of x is in low; otherwise it is in high.
            if x <= -low[0]:
                gone_low[x] = gone_low.get(x, 0) + 1
                nlow -= 1                                                      # viz: drop
            else:
                gone_high[x] = gone_high.get(x, 0) + 1
                nhigh -= 1                                                     # viz: drop
        # 1 add or 1 remove changes the sizes by 1, so at most 1 value moves across.
        if nlow > nhigh + 1:
            clean(low, gone_low, -1)
            y = -heappop(low)
            heappush(high, y)
            nlow -= 1
            nhigh += 1                                                         # viz: shift
        elif nhigh > nlow:
            clean(high, gone_high, 1)
            y = heappop(high)
            heappush(low, -y)
            nhigh -= 1
            nlow += 1                                                          # viz: shift
    sys.stdout.write("\n".join(out) + "\n")


main()
