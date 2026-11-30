import heapq
import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    S = [int(x) for x in data[1:2 * n + 1:2]]
    E = [int(x) for x in data[2:2 * n + 2:2]]
    # Meetings in order of start; Python's sort is stable, so equal starts keep input order.
    order = sorted(range(n), key=lambda i: S[i])
    # busy: min-heap of (end, room), so busy[0] is the room that frees first.
    # free: min-heap of room numbers, so free[0] is the lowest free room.
    busy = []
    free = []
    room = [0] * n
    opened = 0
    for i in order:
        s = S[i]
        while busy and busy[0][0] <= s:
            _, r = heapq.heappop(busy)
            heapq.heappush(free, r)                                            # viz: free
        if free:
            r = heapq.heappop(free)                                            # viz: reuse
        else:
            opened += 1
            r = opened                                                         # viz: open
        room[i] = r
        heapq.heappush(busy, (E[i], r))
    out.append(str(opened))
    out.append(" ".join(map(str, room)))                                       # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
