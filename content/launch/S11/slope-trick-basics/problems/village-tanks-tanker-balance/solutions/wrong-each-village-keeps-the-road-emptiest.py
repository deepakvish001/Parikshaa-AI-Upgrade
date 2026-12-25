import sys
import heapq


def tanker_cost(lo, hi, g):
    # Return the smallest total diesel, or -1 if the loads cannot add up to 0.
    if sum(lo) > 0 or sum(hi) < 0:
        return -1
    n = len(lo)
    low_rest = [0] * (n + 1)
    high_rest = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        low_rest[i] = low_rest[i + 1] + lo[i]
        high_rest[i] = high_rest[i + 1] + hi[i]
    x = cost = 0
    for i in range(n - 1):
        first = max(x + lo[i], -high_rest[i + 1])
        last = min(x + hi[i], -low_rest[i + 1])
        x = max(first, min(0, last))
        cost += g[i] * abs(x)
    return cost
    huge = 10**12
    left = [(0, huge)]  # (-point, weight), a max-heap
    right = [(0, huge)]  # (point, weight), a min-heap
    add_left = add_right = best = 0
    n = len(lo)
    for i in range(n):
        add_left += lo[i]
        add_right += hi[i]
        if i == n - 1:
            break
        for side in (1, -1):
            road = g[i]
            if side == 1:  # g * max(0, x)
                heapq.heappush(left, (add_left, road))
                while road:
                    key, w = heapq.heappop(left)
                    x = add_left - key
                    take = min(w, road)
                    best += take * x  # viz: move
                    road -= take
                    heapq.heappush(right, (x - add_right, take))
                    if w > take:
                        heapq.heappush(left, (key, w - take))
            else:  # g * max(0, -x)
                heapq.heappush(right, (-add_right, road))
                while road:
                    key, w = heapq.heappop(right)
                    x = key + add_right
                    take = min(w, road)
                    best -= take * x  # viz: back
                    road -= take
                    heapq.heappush(left, (add_left - x, take))
                    if w > take:
                        heapq.heappush(right, (key, w - take))
    for key, w in left:
        best += w * max(0, add_left - key)
    for key, w in right:
        best += w * max(0, -(key + add_right))
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(tanker_cost(data[1:n + 1], data[n + 1:2 * n + 1], data[2 * n + 1:]))


main()
