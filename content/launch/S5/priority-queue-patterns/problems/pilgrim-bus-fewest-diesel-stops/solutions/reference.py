import heapq
import sys


def fewest_stops(dist, fuel, xs, gs):
    # reach = the farthest km the bus can get to with the diesel taken so far.
    # Every pump the bus has passed goes into a max-heap (negated values in Python).
    # When the bus cannot reach the destination, it "goes back in time" and takes the biggest pump passed.
    reach = fuel
    heap = []
    stops = 0
    i = 0
    n = len(xs)
    while reach < dist:
        while i < n and xs[i] <= reach:
            heapq.heappush(heap, -gs[i])  # viz: pass
            i += 1
        if not heap:
            return -1
        reach += -heapq.heappop(heap)
        stops += 1  # viz: refuel
    return stops


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, dist, fuel = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        xs = []
        gs = []
        for _ in range(n):
            xs.append(int(data[pos]))
            gs.append(int(data[pos + 1]))
            pos += 2
        out.append(str(fewest_stops(dist, fuel, xs, gs)))
    sys.stdout.write("\n".join(out) + "\n")


main()
