import heapq
import sys
from collections import deque


def main():
    data = sys.stdin.read().split()
    k = int(data[0])
    lines = [deque() for _ in range(k + 1)]
    heap = []
    out = []
    i = 2
    for _ in range(int(data[1])):
        if data[i] == "1":
            c, roll = int(data[i + 1]), int(data[i + 2])
            i += 3
            lines[c].append(roll)
            if len(lines[c]) == 1:
                heapq.heappush(heap, (roll, c))
        else:
            i += 1
            if not heap:
                out.append("-1 -1")
                continue
            roll, c = heapq.heappop(heap)
            lines[c].popleft()
            if lines[c]:
                heapq.heappush(heap, (lines[c][0], c))
            out.append(f"{roll} {c}")
    print("\n".join(out))


main()
