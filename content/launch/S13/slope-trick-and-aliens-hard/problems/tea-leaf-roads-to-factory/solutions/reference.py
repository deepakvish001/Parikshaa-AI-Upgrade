import sys
from heapq import heappop, heappush


def leaf_profit(n, stock, price, parent, toll, low, high):
    # Lists are 1-based. Return the largest profit, or None if it is impossible.
    kilos = stock[:]  # what is still free of the leaves of each place
    small = [[p * 32768 + i] for i, p in enumerate(price)]
    large = [[-p * 32768 + i] for i, p in enumerate(price)]
    fall = [0] * (n + 1)  # true gain = stored gain - fall
    free = stock[:]
    locked, sure = [0] * (n + 1), [0] * (n + 1)  # locked kg and their profit

    def take(heap, much):
        # remove `much` kg from the top of the heap; return the sum of their stored gains
        got = 0
        while much:
            code = heap[0]
            i = code & 32767
            part = min(much, kilos[i])
            kilos[i] -= part
            much -= part
            got += part * (code >> 15)
            if kilos[i] == 0:
                heappop(heap)
        return got

    for v in range(n, 1, -1):
        if locked[v] > high[v] or locked[v] + free[v] < low[v]:
            return None
        extra = locked[v] + free[v] - high[v]
        if extra > 0:
            take(small[v], extra)
            free[v] -= extra
        more = low[v] - locked[v]
        if more > 0:
            sure[v] += -take(large[v], more) - more * fall[v]
            locked[v] += more
            free[v] -= more
        fall[v] += toll[v]
        sure[v] -= toll[v] * locked[v]
        p = parent[v]
        locked[p] += locked[v]
        sure[p] += sure[v]
        free[p] += free[v]
        if len(small[p]) < len(small[v]):
            small[p], small[v] = small[v], small[p]
            large[p], large[v] = large[v], large[p]
            fall[p], fall[v] = fall[v], fall[p]
        change = fall[p] - fall[v]
        for code in small[v]:
            i = code & 32767
            if kilos[i]:
                gain = (code >> 15) + change
                heappush(small[p], gain * 32768 + i)
                heappush(large[p], -gain * 32768 + i)
        small[v] = large[v] = None  # viz: road
    profit = sure[1]
    for code in small[1]:
        profit += max(0, (code >> 15) - fall[1]) * kilos[code & 32767]
    return profit


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    rest = data[2 * n + 1:]
    roads = [[0, 0] + rest[k::4] for k in range(4)]
    profit = leaf_profit(n, [0] + data[1:n + 1], [0] + data[n + 1:2 * n + 1], *roads)
    print("IMPOSSIBLE" if profit is None else profit)


main()
