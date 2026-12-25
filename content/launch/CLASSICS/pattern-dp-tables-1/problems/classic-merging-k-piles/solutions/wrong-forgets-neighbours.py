import sys
import heapq


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, row = data[0], data[1], data[2:]
    if (n - 1) % (k - 1) != 0:
        print(-1)
        return
    heapq.heapify(row)
    total = 0
    while len(row) > 1:
        poured = sum(heapq.heappop(row) for _ in range(k))
        total += poured
        heapq.heappush(row, poured)
    print(total)


main()
