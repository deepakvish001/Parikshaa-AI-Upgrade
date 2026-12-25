import sys


def fastest_packing(p, m, desks):
    # desks[i] = (t, d). Return the smallest number of minutes for m parcels.
    share = (m + p - 1) // p
    desks = sorted(desks, key=lambda x: share * x[0] + x[1] * share * (share - 1) // 2)[:p]
    low = 1
    high = min(t * m + d * m * (m - 1) // 2 for t, d in desks)
    while low < high:
        mid = (low + high) // 2
        counts = []
        for t, d in desks:
            if d == 0:
                a = mid // t
            else:
                k = 2 * t - d
                a = (isqrt(k * k + 8 * d * mid) - k) // (2 * d)
            counts.append(min(a, m))
        counts.sort(reverse=True)
        total = sum(counts[:p])
        if total >= m:
            high = mid  # viz: try
        else:
            low = mid + 1  # viz: more
    return low


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, p, m = data[:3]
    desks = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    print(fastest_packing(p, m, desks))


from math import isqrt
main()
