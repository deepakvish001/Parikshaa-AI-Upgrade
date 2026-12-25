import sys


def common_kinds(n, k, a):
    places = [[] for _ in range(n + 1)]
    for i, kind in enumerate(a, 1):
        places[kind].append(i)
    row = [0] + a
    seen = [0] * (n * k + 2)  # seen[n + v]: how many earlier prefix sums are v
    total = 0
    for kind in range(1, n + 1):
        spots = places[kind]
        m = len(spots)
        right = [0] * m
        reach = 0
        for t in range(m):
            reach = max(spots[t], reach + 1) + k - 1
            right[t] = reach
        left = [0] * m
        reach = n + 1
        for t in range(m - 1, -1, -1):
            reach = min(spots[t], reach - 1) - (k - 1)
            left[t] = reach - 1
        t = 0
        while t < m:
            lo, hi = max(1, left[t]), right[t]
            t += 1
            while t < m and left[t] <= hi:
                hi = right[t]
                t += 1
            hi = min(hi, n)
            at = low = high = n
            seen[at] = below = 1  # below: earlier sums that are not larger than this one
            part = 0
            for i in range(lo, hi + 1):
                if row[i] == kind:
                    for at in range(at + 1, at + k):
                        below += seen[at]
                    if at > high:
                        high = at
                else:
                    below -= seen[at]
                    at -= 1
                    if at < low:
                        low = at
                part += below
                seen[at] += 1
                below += 1
            for at in range(low, high + 1):
                seen[at] = 0
            total += part  # viz: stretch
    return total


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    print(common_kinds(data[0], data[1], data[2:]))


main()
