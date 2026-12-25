import sys
from bisect import bisect_left


def kth_overtake(a, b, k):
    # Return (p, q) with the time p / q of the k-th overtake, or None.
    scale = 1 << 28
    lines = []
    for x, y in zip(a, b):
        lines.append((x, y))  # viz: line
    lines.sort()
    same = 0
    run = 1
    for i in range(1, len(lines)):
        run = run + 1 if lines[i] == lines[i - 1] else 1
        same += run - 1

    def met(m):
        seen = []
        total = 0
        for x, y in lines:
            value = x * scale + y * m
            at = bisect_left(seen, value)
            total += len(seen) - at
            seen.insert(at, value)
        return total - same

    low, high = 1, 10**6 * scale
    if met(high) < k:
        return None
    while low < high:
        mid = (low + high) // 2
        if met(mid) >= k:
            high = mid
        else:
            low = mid + 1
    q = 1
    while low * q % scale >= q:  # viz: try
        q += 1
    return low * q // scale, q


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    found = kth_overtake(data[2::2], data[3::2], k)
    if found is None:
        print(-1)
    else:
        print(*found)


main()
