import sys
from heapq import heappush, heappushpop


def smallest_worst_fine(k, t, d, w):
    # Return the smallest possible largest fine after at most k waivers.
    keep = sorted(range(len(t)), key=lambda i: w[i])[:len(t) - k]
    if not keep:
        return 0
    t = [t[i] for i in keep]
    d = [d[i] for i in keep]
    w = [w[i] for i in keep]
    k = 0
    n = len(t)

    def waivers(limit):
        order = sorted((d[i] + limit // w[i], t[i]) for i in range(n))
        heap = []
        busy = 0
        dropped = 0
        for last, need in order:
            busy += need
            if busy > last:
                busy += heappushpop(heap, -need)
                dropped += 1
            else:
                heappush(heap, -need)
        return dropped

    low, high = 0, max(w) * sum(t)
    while low < high:
        mid = (low + high) // 2
        used = waivers(mid)
        if used <= k:
            high = mid  # viz: ok
        else:
            low = mid + 1  # viz: no
    return low


def main():
    data = list(map(int, sys.stdin.read().split()))
    k = data[1]
    print(smallest_worst_fine(k, data[2::3], data[3::3], data[4::3]))


main()
