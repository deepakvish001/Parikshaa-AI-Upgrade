import sys
import heapq


def main():
    data = sys.stdin.read().split()
    w = int(data[1])
    high = []
    low = []
    out = []
    for i in range(2, len(data), 2):
        t = int(data[i])
        v = int(data[i + 1])
        heapq.heappush(high, (-v, -t))
        heapq.heappush(low, (v, -t))
        while -high[0][1] <= t - w:
            heapq.heappop(high)
        while -low[0][1] <= t - w:
            heapq.heappop(low)
        out.append(-high[0][0] - low[0][0])
    print("\n".join(map(str, out)))


main()
