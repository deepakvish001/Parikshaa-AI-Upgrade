import sys
from heapq import heappush, heappushpop


def least_shift(n, depth, up, low, high):
    # Index 0 is not used; up, low and high start at index 2. Return the least cost.
    # state of a platform: [left bends (negated), right bends, shift of left, shift of right, lowest cost]
    state = [None] * (n + 1)
    for v in range(n, 0, -1):
        mine = state[v]
        state[v] = None
        d = depth[v]
        if mine is None:
            mine = [[-d], [d], 0, 0, 0]
        else:
            left, right, sl, sr, cost = mine
            r = heappushpop(right, d - sr) + sr
            heappush(left, sl - r)
            cost += d - r
            l = sl - heappushpop(left, sl - d)
            heappush(right, l - sr)
            mine[4] = cost + l - d
        lowest = mine[4]  # viz: done
        if v == 1:
            return lowest
        mine[2] -= high[v]
        mine[3] -= low[v]
        p = up[v]
        other = state[p]
        if other is None:
            state[p] = mine
            continue
        if len(other[0]) < len(mine[0]):
            mine, other = other, mine
        left, right, sl, sr, cost = other
        cost += mine[4]
        for y in mine[0]:
            a = mine[2] - y
            r = heappushpop(right, a - sr) + sr
            heappush(left, sl - r)
            cost += a - r
        for y in mine[1]:
            a = mine[3] + y
            l = sl - heappushpop(left, sl - a)
            heappush(right, l - sr)
            cost += l - a
        other[4] = cost
        state[p] = other


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    depth = [0] + data[1:n + 1]
    up = [0, 0] + data[n + 1::3]
    low = [0, 0] + data[n + 2::3]
    high = [0, 0] + data[n + 3::3]
    print(least_shift(n, depth, up, low, high))


main()
