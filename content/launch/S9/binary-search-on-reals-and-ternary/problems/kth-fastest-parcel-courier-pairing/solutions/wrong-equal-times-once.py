import sys
from bisect import bisect_right
from itertools import repeat


def kth_time(dist, speed, k):
    # Return the k-th smallest dist[i] / speed[j].
    near = sorted(set(dist))
    k = min(k, len(near) * len(speed))
    low, high = 0.0, 0.0
    for i, s in enumerate(speed):
        high = max(high, near[-1] / s)  # viz: rider
    for _ in range(60):
        mid = (low + high) / 2
        reach = [mid * s for s in speed]
        if sum(map(bisect_right, repeat(near), reach)) >= k:
            high = mid
        else:
            low = mid
    return high  # viz: done


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, m, k = data[0], data[1], data[2]
    print("%.9f" % kth_time(data[3:3 + n], data[3 + n:3 + n + m], k))


main()
