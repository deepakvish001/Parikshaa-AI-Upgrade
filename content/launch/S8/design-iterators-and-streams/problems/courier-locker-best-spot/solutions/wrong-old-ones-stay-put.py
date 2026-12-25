import sys
import heapq


def main():
    data = sys.stdin.read().split()
    low, high = [], []
    total = 0
    for x in map(int, data[1:1 + int(data[0])]):
        heapq.heappush(low, -x)
        heapq.heappush(high, -heapq.heappop(low))
        if len(high) > len(low):
            heapq.heappush(low, -heapq.heappop(high))
        spot = -low[0]
        total += abs(x - spot)  # forgets that the others are now measured to a new spot
        print(spot, total)


main()
