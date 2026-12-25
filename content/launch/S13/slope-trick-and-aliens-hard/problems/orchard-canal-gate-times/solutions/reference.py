import sys
from heapq import heappush, heapreplace


def least_shift(n, wish, parent, low, high):
    # Lists are 1-based. Return the smallest number of complaints.
    # before[v]: bend points left of the lowest point, negated; after[v]: those right of it.
    # The true value is the stored one plus boff[v] or aoff[v].
    before = [[-w] for w in wish]
    after = [[w] for w in wish]
    boff, aoff = [0] * (n + 1), [0] * (n + 1)
    total = 0

    def tilt(near, noff, far, foff, at):
        # add max(0, at - x); return how much the lowest value rises
        place = near[0] + noff
        if place >= at:
            heappush(far, -at - foff)
            return 0
        heapreplace(near, at - noff)
        heappush(far, -place - foff)
        return at - place

    for v in range(n, 1, -1):
        boff[v] += high[v]
        aoff[v] -= low[v]
        p = parent[v]  # viz: gate
        if len(before[p]) < len(before[v]):
            before[p], before[v] = before[v], before[p]
            after[p], after[v] = after[v], after[p]
            boff[p], boff[v] = boff[v], boff[p]
            aoff[p], aoff[v] = aoff[v], aoff[p]
        for x in before[v]:
            total += tilt(after[p], aoff[p], before[p], boff[p], -x - boff[v])
        for x in after[v]:
            total += tilt(before[p], boff[p], after[p], aoff[p], -x - aoff[v])
        before[v] = after[v] = None
    return total


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    wish = [0] + data[1:n + 1]
    rest = data[n + 1:]
    print(least_shift(n, wish, [0, 0] + rest[0::3], [0, 0] + rest[1::3], [0, 0] + rest[2::3]))


main()
