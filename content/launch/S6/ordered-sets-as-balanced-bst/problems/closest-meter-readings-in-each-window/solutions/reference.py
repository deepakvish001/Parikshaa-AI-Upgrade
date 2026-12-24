import sys
from bisect import bisect_left, bisect_right
from heapq import heappop, heappush


def closest_readings(a, k):
    # Return (smallest_difference, how_many) for every group of k readings.
    vals = []
    count = {}  # difference -> how many times it is in the group
    heap = []  # differences; ones whose count fell to 0 are thrown away late
    answers = []

    def put(d):
        c = count.get(d, 0)
        if not c:
            heappush(heap, d)
        count[d] = c + 1

    for right, x in enumerate(a):
        i = bisect_right(vals, x)  # viz: add
        if 0 < i < len(vals):
            count[vals[i] - vals[i - 1]] -= 1
        if i > 0:
            put(x - vals[i - 1])
        if i < len(vals):
            put(vals[i] - x)
        vals.insert(i, x)
        if right >= k:
            old = a[right - k]
            j = bisect_left(vals, old)
            del vals[j]
            if j > 0:
                count[old - vals[j - 1]] -= 1
            if j < len(vals):
                count[vals[j] - old] -= 1
            if 0 < j < len(vals):
                put(vals[j] - vals[j - 1])
        if right >= k - 1:
            while not count[heap[0]]:
                heappop(heap)
            answers.append((heap[0], count[heap[0]]))
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    answers = closest_readings(data[2:], data[1])
    print("\n".join("%d %d" % pair for pair in answers))


main()
