import sys


def earliest_hour(m, s, a, p):
    # Return the smallest hour by which all parcels can be delivered, or -1.
    if 0 in p:
        return -1
    load = [0] * m
    last = 0
    for mask in sorted(p, key=lambda x: bin(x).count("1")):
        end, j = min((a[j] + (load[j] + 1) * s[j], j) for j in range(m) if mask >> j & 1)
        load[j] += 1
        last = max(last, end)
    return last
    need = [0] * (1 << m)
    for mask in p:
        if mask == 0:
            return -1
        need[mask] += 1
    for j in range(m):
        bit = 1 << j
        for group in range(1 << m):
            if group & bit:
                need[group] += need[group ^ bit]
    low, high = 0, max(a) + len(p) * max(s)
    while low < high:
        mid = (low + high) // 2
        trips = [0]
        for j in range(m):
            own = (mid - a[j]) // s[j] if mid > a[j] else 0
            trips += [t + own for t in trips]
        if all(map(operator.ge, trips, need)):  # viz: check
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    s = data[2 : 2 + 2 * m : 2]
    a = data[3 : 2 + 2 * m : 2]
    p = data[2 + 2 * m :]
    print(earliest_hour(m, s, a, p))


import operator

main()
