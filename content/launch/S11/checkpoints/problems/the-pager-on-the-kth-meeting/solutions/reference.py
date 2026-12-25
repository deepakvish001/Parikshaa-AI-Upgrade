import sys


def kth_beep(n, length, k, x, v):
    # x[i] start position, v[i] speed, track length `length`. Return the second, or -1.
    slow, fast = min(v), max(v)
    if slow == fast:
        return -1
    order = sorted(range(n), key=lambda i: v[i])
    speed = [v[i] - slow for i in order]
    start = [x[i] for i in order]
    fixed = 0
    seen = []
    for place in start:
        fixed += len(seen) - bisect_right(seen, place)
        insort(seen, place)

    def beeps(t):
        total = fixed
        laps = 0
        rests = []
        for j in range(n):
            q, r = divmod(start[j] + speed[j] * t, length)
            at = bisect_right(rests, r)
            total += j * q - laps - (j - at)
            rests.insert(at, r)
            laps += q
        return total

    low, high = 0, (k * length) // (fast - slow) + 1
    while high - low > 1:
        mid = (low + high) // 2
        if beeps(mid) >= k:  # viz: probe
            high = mid
        else:
            low = mid
    return high


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, length, k = data[:3]
    print(kth_beep(n, length, k, data[3:3 + n], data[3 + n:]))


from bisect import bisect_right, insort

main()
