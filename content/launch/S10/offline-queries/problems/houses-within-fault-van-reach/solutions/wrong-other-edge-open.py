import sys


def reachable(xs, ys, vx, vy, ds):
    # house i is at (xs[i], ys[i]); question j is the van (vx[j], vy[j]) with range ds[j].
    n = len(xs)
    houses = sorted((x + y, x - y) for x, y in zip(xs, ys))
    values = sorted(v for _, v in houses)
    events = []
    for j in range(len(ds)):
        u, v = vx[j] + vy[j], vx[j] - vy[j]
        low = bisect.bisect_left(values, v - ds[j])
        high = max(low, bisect.bisect_left(values, v + ds[j]))
        events.append((u + ds[j], j, 1, low, high))
        events.append((u - ds[j] - 1, j, -1, low, high))
    events.sort()
    tree = [0] * (n + 1)
    answer = [0] * len(ds)
    used = 0
    for edge, j, sign, low, high in events:
        while used < n and houses[used][0] <= edge:
            i = bisect.bisect_left(values, houses[used][1]) + 1  # viz: house
            while i <= n:
                tree[i] += 1
                i += i & -i
            used += 1
        inside = 0
        while high > 0:
            inside += tree[high]
            high -= high & -high
        while low > 0:
            inside -= tree[low]
            low -= low & -low
        answer[j] += sign * inside  # viz: edge
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    at = 2 + 2 * n
    rest = data[at:]
    for x in reachable(data[2:at:2], data[3:at:2], rest[0:3 * q:3], rest[1:3 * q:3], rest[2:3 * q:3]):
        print(x)


import bisect

main()
