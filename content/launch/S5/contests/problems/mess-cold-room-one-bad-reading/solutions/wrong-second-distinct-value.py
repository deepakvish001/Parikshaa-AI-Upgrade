import sys


def safe_runs(n, D, temp):
    # return the number of runs that are safe after striking at most one reading
    high, low = [], []  # (-value, place) and (value, place)
    left = 0
    count = 0

    def two(heap):
        while heap[0][1] < left:
            heapq.heappop(heap)
        first = heapq.heappop(heap)
        while heap[0][1] < left:
            heapq.heappop(heap)
        kept = [first]
        while heap and (heap[0][0] == first[0] or heap[0][1] < left):
            entry = heapq.heappop(heap)
            if entry[1] >= left:
                kept.append(entry)
        second = heap[0] if heap else first
        for entry in kept[1:]:
            heapq.heappush(heap, entry)
        heapq.heappush(heap, first)
        return first[0], second[0]

    for right in range(n):
        heapq.heappush(high, (-temp[right], right))
        heapq.heappush(low, (temp[right], right))
        while right - left + 1 > 2:
            a, b = two(high)
            c, d = two(low)
            if -b - c <= D or -a - d <= D:
                break
            left += 1  # viz: cut
        count += right - left + 1  # viz: add
    return count


def main():
    data = sys.stdin.read().split()
    n, D = int(data[0]), int(data[1])
    temp = [int(x) for x in data[2:]]
    print(safe_runs(n, D, temp))


import heapq
main()
