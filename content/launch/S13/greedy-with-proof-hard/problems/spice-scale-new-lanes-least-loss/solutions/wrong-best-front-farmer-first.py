import sys
import heapq
from fractions import Fraction


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, p, lanes = data[0], 1, []
    for _ in range(k):
        m = data[p]
        lanes.append([(data[p + 1 + 2 * j], data[p + 2 + 2 * j]) for j in range(m)])
        p += 1 + 2 * m
        heap = [(-Fraction(lane[0][1], lane[0][0]), x, 0) for x, lane in enumerate(lanes)]
        heapq.heapify(heap)
        clock = loss = 0
        while heap:
            _, x, j = heapq.heappop(heap)
            t, w = lanes[x][j]
            clock += t
            loss += clock * w
            if j + 1 < len(lanes[x]):
                t, w = lanes[x][j + 1]
                heapq.heappush(heap, (-Fraction(w, t), x, j + 1))
        print(loss)


main()
