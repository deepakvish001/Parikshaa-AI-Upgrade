import sys


def dam_cost(s, r, d, c, p, q):
    # Lists are 0-indexed by day. Return the smallest total cost.
    slope, length = [], []
    low, high = [], []

    def add(k, size):
        if size > 0:
            heapq.heappush(low, (k, len(slope)))
            heapq.heappush(high, (-k, len(slope)))
            slope.append(k)
            length.append(size)

    right = s
    value = total = 0
    for i in range(len(r)):
        right += r[i]
        value += q[i] * d[i]
        while low and slope[low[0][1]] <= -p[i]:
            j = heapq.heappop(low)[1]
            total -= length[j]
            length[j] = 0
        add(q[i], d[i])
        total += d[i]
        if total < right:
            add(-p[i], right - total)
        else:
            extra = total - right
            while extra:
                j = low[0][1]
                cut = min(extra, length[j])
                length[j] -= cut
                extra -= cut
                if not length[j]:
                    heapq.heappop(low)
        total = right
        while right > c[i]:
            j = high[0][1]
            cut = min(right - c[i], length[j])
            value -= slope[j] * cut
            length[j] -= cut
            right -= cut
            if not length[j]:
                heapq.heappop(high)
        total = right  # viz: day
    for j in range(len(slope)):
        if slope[j] > 0:
            value -= slope[j] * length[j]
    return value


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, s = data[0], data[1]
    r, d, c, p, q = (data[2 + k * n : 2 + (k + 1) * n] for k in range(5))
    print(dam_cost(s, r, d, c, p, q))


import heapq

main()
