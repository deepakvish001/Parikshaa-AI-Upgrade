import sys
import heapq

NO_PLAN = -10**18


def best_stalls(n, parent, gain, lo, hi):
    # All lists are 1-based (index 0 is not used). Return the total or NO_PLAN.
    low = [None] * (n + 1)  # pool of every area, smallest gain first
    high = [None] * (n + 1)  # the same pool, largest gain first
    gone = [False] * (n + 1)  # offices that are deleted or already sent for sure
    least = [0] * (n + 1)
    most = [0] * (n + 1)
    fixed = 0
    for v in range(n, 0, -1):
        small, large = low[v] or [], high[v] or []
        heapq.heappush(small, (gain[v], v))
        heapq.heappush(large, (-gain[v], v))
        most[v] += 1
        if lo[v] > most[v] or hi[v] < least[v]:
            return NO_PLAN
        while most[v] > hi[v]:
            _, x = heapq.heappop(small)
            if not gone[x]:
                gone[x] = True
                most[v] -= 1
        while least[v] < lo[v]:
            _, x = heapq.heappop(large)
            if not gone[x]:
                gone[x] = True
                fixed += gain[x]
                least[v] += 1
        up = parent[v]
        most[up] += most[v]
        if low[up] is None:
            low[up], high[up] = small, large
        else:
            for pools, mine in ((low, small), (high, large)):
                other = pools[up]
                if len(other) < len(mine):
                    other, mine = mine, other
                for item in mine:
                    heapq.heappush(other, item)
                pools[up] = other
        least[up] += least[v]  # viz: office
    return fixed + sum(gain[v] for v in range(1, n + 1) if not gone[v] and gain[v] > 0)


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    gain = [0] + data[n + 1:2 * n + 1]
    lo, hi = [0] * (n + 1), [n] * (n + 1)
    for j in range(2 * n + 1, 2 * n + 1 + 3 * m, 3):
        lo[data[j]], hi[data[j]] = data[j + 1], data[j + 2]
    best = best_stalls(n, parent, gain, lo, hi)
    print("IMPOSSIBLE" if best == NO_PLAN else best)


main()
