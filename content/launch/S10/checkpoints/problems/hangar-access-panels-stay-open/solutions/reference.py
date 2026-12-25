import sys


def open_cost(d, weight, checks):
    # panel j has weight[j] and is needed by the checks in checks[j] (numbered from 1).
    n = len(d)
    size = 1 << n
    inside = [0] * size
    for w, need in zip(weight, checks):
        mask = 0
        for x in need:
            mask |= 1 << (x - 1)
        inside[mask] += w
    for b in range(n):
        bit = 1 << b
        for start in range(bit, size, bit << 1):
            for mask in range(start, start + bit):
                inside[mask] += inside[mask - bit]
    every = inside[size - 1]
    full = size - 1
    best = [0] * size
    pairs = [(1 << j, d[j]) for j in range(n)]
    for mask in range(1, size):
        outside = every - inside[full ^ mask]
        low = None
        for bit, minutes in pairs:
            if mask & bit:
                rest = mask ^ bit
                value = best[rest] + minutes * (outside - inside[rest])
                if low is None or value < low:
                    low = value
        best[mask] = low  # viz: set
    return best[full]


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, m = next(data), next(data)
    d = [next(data) for _ in range(n)]
    weight, checks = [], []
    for _ in range(m):
        weight.append(next(data))
        k = next(data)
        checks.append([next(data) for _ in range(k)])
    print(open_cost(d, weight, checks))


main()
