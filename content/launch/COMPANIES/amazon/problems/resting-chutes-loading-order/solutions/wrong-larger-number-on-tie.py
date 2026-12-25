import sys
import heapq
from collections import deque


def loading_order(chutes, c):
    # chutes[i] lists priorities from front to back. Return (last_minute, chute_numbers).
    ready = [(-line[0], -i) for i, line in enumerate(chutes) if line]
    heapq.heapify(ready)
    resting = deque()
    taken = [0] * len(chutes)
    minute = 0
    order = []
    while ready or resting:
        minute += 1
        if not ready and resting[0][0] > minute:
            minute = resting[0][0]
        while resting and resting[0][0] <= minute:
            i = resting.popleft()[1]
            heapq.heappush(ready, (-chutes[i][taken[i]], -i))
        i = abs(heapq.heappop(ready)[1])
        order.append(i + 1)  # viz: take
        taken[i] += 1
        if taken[i] < len(chutes[i]):
            resting.append((minute + c + 1, i))
    return minute, order


def main():
    lines = sys.stdin.read().split("\n")
    q, c = map(int, lines[0].split())
    chutes = [list(map(int, lines[i + 1].split()))[1:] for i in range(q)]
    minute, order = loading_order(chutes, c)
    print(minute)
    print(*order)


main()
