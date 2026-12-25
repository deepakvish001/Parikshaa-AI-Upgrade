import sys
import heapq


def brake_van_load(n, cap, weight, dest):
    # weight[i] and dest[i] belong to the parcel of station i, i = 1..n. Return (arrived, total weight).
    far = [0] * 120001
    heap = []
    load = count = total = 0
    for i in range(1, n + 1):
        load -= far[i]
        heapq.heappush(heap, -(dest[i] << 17 | (131071 - i)))  # viz: board
        far[dest[i]] += weight[i]
        load += weight[i]
        count += 1
        total += weight[i]
        while load > cap:
            j = 131071 - (-heapq.heappop(heap) & 131071)
            load -= weight[j]
            far[dest[j]] -= weight[j]
            count -= 1
            total -= weight[j]
    return count, total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, cap = data[0], data[1]
    weight = [0] + data[2:2 * n + 2:2]
    dest = [0] + data[3:2 * n + 3:2]
    print(*brake_van_load(n, cap, weight, dest))


main()
