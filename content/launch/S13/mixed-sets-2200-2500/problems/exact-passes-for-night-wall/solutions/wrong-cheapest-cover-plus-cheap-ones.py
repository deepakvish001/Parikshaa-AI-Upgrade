import sys


def main():
    from heapq import heappop, heappush
    data = list(map(int, sys.stdin.read().split()))
    hours, m, k = data[:3]
    shifts = sorted(zip(data[3::3], data[4::3], data[5::3]))
    heap = [(0, 0, 0, -1)]
    came = [-1] * m
    for i, (a, b, pay) in enumerate(shifts):
        while heap and heap[0][2] < a - 1:
            heappop(heap)
        if not heap:
            print(-1)
            return
        cost, number, _, last = heap[0]
        came[i] = last
        heappush(heap, (cost + pay, number + 1, b, i))
    while heap and heap[0][2] < hours:
        heappop(heap)
    if not heap:
        print(-1)
        return
    cost, number, _, i = heap[0]
    chosen = set()
    while i >= 0:
        chosen.add(i)
        i = came[i]
    if number > k:
        print(-1)
        return
    rest = sorted(shifts[i][2] for i in range(m) if i not in chosen)
    print(cost + sum(rest[:k - number]))


main()
