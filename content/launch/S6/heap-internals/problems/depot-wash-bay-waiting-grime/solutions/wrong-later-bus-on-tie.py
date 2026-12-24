import sys
import heapq


def wash_order(t, g):
    # Return the bus taken at every event with g = 0 (0 if none waits).
    waiting = []
    buses = 0
    washed = []
    for i in range(len(t)):
        if g[i] > 0:
            buses += 1
            heapq.heappush(waiting, (t[i] - g[i], -buses))  # viz: in
        elif waiting:
            washed.append(-heapq.heappop(waiting)[1])  # viz: wash
        else:
            washed.append(0)  # viz: none
    return washed


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(*wash_order(data[1::2], data[2::2]))


main()
