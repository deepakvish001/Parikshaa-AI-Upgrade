import heapq
import sys


def furthest_point(h, E, k):
    # Walk the road. Every climb first takes a tow; the k biggest climbs so far keep their tows
    # (a min-heap of size k). When there are k + 1, the smallest one is paid with energy instead.
    tows = []
    left = E
    for i in range(len(h) - 1):
        d = h[i + 1] - h[i]
        if d <= 0:
            continue
        heapq.heappush(tows, d)  # viz: climb
        if len(tows) > k:
            small = heapq.heappop(tows)
            left -= small  # viz: pay
            if left < 0:
                return i
    return len(h) - 1


def least_energy(h, k):
    # Energy to reach the last point: every climb, minus the k biggest ones (they get the tows).
    top = []
    total = 0
    for i in range(len(h) - 1):
        d = h[i + 1] - h[i]
        if d <= 0:
            continue
        total += d
        heapq.heappush(top, d)
        if len(top) > k:
            heapq.heappop(top)
    return total - sum(top)


def main():
    data = sys.stdin.buffer.read().split()
    n, E, k = int(data[0]), int(data[1]), int(data[2])
    h = [int(x) for x in data[3:3 + n]]
    print(furthest_point(h, E, k), least_energy(h, k))


main()
