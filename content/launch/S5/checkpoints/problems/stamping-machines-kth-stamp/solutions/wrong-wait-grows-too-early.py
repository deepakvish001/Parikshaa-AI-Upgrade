import sys
import heapq


def kth_stamp(k, machines):
    # machines[i] is (a, d, g) of machine i + 1. Return (second, machine).
    heap = [(a, i + 1, d, g) for i, (a, d, g) in enumerate(machines)]
    heapq.heapify(heap)
    for _ in range(k):
        time, who, wait, grow = heap[0]
        heapq.heapreplace(heap, (time + wait + grow, who, wait + grow, grow))  # viz: stamp
    return time, who


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    machines = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(n)]
    print(*kth_stamp(k, machines))


main()
