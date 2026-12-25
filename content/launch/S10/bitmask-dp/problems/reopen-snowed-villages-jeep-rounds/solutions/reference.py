import sys


def cheapest_opening(n, weight, roads):
    # roads is a list of pairs (u, v), villages are 1..n. Return the smallest total.
    near = [0] * n
    for u, v in roads:
        near[u - 1] |= 1 << (v - 1)
        near[v - 1] |= 1 << (u - 1)
    best = [0] * (1 << n)
    for mask in range(1, 1 << n):
        low = -1
        rest = mask
        while rest:
            group = todo = rest & -rest
            total = 0
            while todo:
                i = (todo & -todo).bit_length() - 1
                todo &= todo - 1
                total += weight[i]
                new = near[i] & mask & ~group
                group |= new
                todo |= new
            rest &= ~group
            members = group
            while members:
                bit = members & -members
                members ^= bit
                cost = best[mask ^ bit] + total
                if low < 0 or cost < low:
                    low = cost
        best[mask] = low  # viz: set
    return best[-1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    weight = data[2 : 2 + n]
    ends = data[2 + n :]
    roads = list(zip(ends[::2], ends[1::2]))
    print(cheapest_opening(n, weight, roads))


main()
