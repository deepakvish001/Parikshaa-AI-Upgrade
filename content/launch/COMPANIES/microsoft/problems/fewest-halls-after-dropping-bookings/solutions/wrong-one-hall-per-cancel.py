import sys
import heapq


def fewest_halls(n, k, start, end, fixed):
    order = sorted(range(n), key=start.__getitem__)
    ends = [end[i] for i in order]

    def possible(halls):
        running = []
        droppable = []
        dropped = bytearray(n)
        count = 0
        used = 0
        for p, i in enumerate(order):
            s = start[i]
            while running and running[0][0] <= s:
                _, old = heapq.heappop(running)
                if not dropped[old]:
                    count -= 1
            heapq.heappush(running, (end[i], i))
            if not fixed[i]:
                heapq.heappush(droppable, (-end[i], i))
            count += 1  # viz: take
            if count > halls:
                if not droppable or -droppable[0][0] <= s or used == k:
                    return False
                _, gone = heapq.heappop(droppable)
                dropped[gone] = 1
                used += 1
                count -= 1
        return True

    moments = sorted([(start[i], 1) for i in range(n)] + [(end[i], -1) for i in range(n)])
    now = peak = 0
    for _, d in moments:
        now += d
        peak = max(peak, now)
    pinned = 0
    now = 0
    for _, d in sorted([(start[i], 1) for i in range(n) if fixed[i]] + [(end[i], -1) for i in range(n) if fixed[i]]):
        now += d
        pinned = max(pinned, now)
    return max(pinned, peak - k)
    low, high = 0, n
    while low < high:
        mid = (low + high) // 2
        if possible(mid):
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k = data[0], data[1]
    print(fewest_halls(n, k, data[2::3], data[3::3], data[4::3]))


main()
