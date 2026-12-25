import sys


def closest_pairs(n, parent, num):
    # parent[i] and num[i] are for sections 1..n (index 0 unused). Return a (d, k) for each of 1..n.
    bags = [[] for _ in range(n + 1)]
    none = 10**18
    gap = [none] * (n + 1)
    times = [0] * (n + 1)
    answer = [(0, 0)] * n

    def pour(v, x):
        bag = bags[v]
        at = bisect.bisect_left(bag, x)
        for side in (at - 1, at):
            if 0 <= side < len(bag):
                g = abs(x - bag[side])
                if g < gap[v]:
                    gap[v], times[v] = g, 1  # viz: closer
                elif g == gap[v]:
                    times[v] += 1  # viz: again
        bag.insert(at, x)  # viz: pour

    for v in range(n, 0, -1):
        pour(v, num[v])
        if times[v]:
            answer[v - 1] = (gap[v], times[v])
        if v > 1:
            p = parent[v]
            if len(bags[v]) > len(bags[p]):
                bags[v], bags[p] = bags[p], bags[v]
                gap[v], gap[p] = gap[p], gap[v]
                times[v], times[p] = times[p], times[v]
            if gap[v] < gap[p]:
                gap[p], times[p] = gap[v], times[v]
            elif gap[v] == gap[p]:
                times[p] += times[v]
            for x in bags[v]:
                pour(p, x)
            bags[v] = None
    return answer


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    parent = [0, 0] + [int(x) for x in data[1:n]]
    num = [0] + [int(x) for x in data[n:]]
    for d, k in closest_pairs(n, parent, num):
        print(d, k)


import bisect

main()
