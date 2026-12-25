import sys


def fewest_trips(cap, weight, pairs):
    # pairs holds parcel numbers from 1. Return the fewest trips.
    n = len(weight)
    enemy = [0] * n
    for u, v in pairs:
        enemy[u - 1] |= 1 << (v - 1)
        enemy[v - 1] |= 1 << (u - 1)
    size = 1 << n
    ok = [True] * size
    load = [0] * size
    for mask in range(1, size):
        low = (mask & -mask).bit_length() - 1
        rest = mask & (mask - 1)
        load[mask] = load[rest] + weight[low]
        ok[mask] = ok[rest] and load[mask] <= cap and not enemy[low] & rest
    trips = []
    for i in sorted(range(n), key=lambda j: -weight[j]):
        for t in trips:
            if ok[t | 1 << i]:
                trips[trips.index(t)] = t | 1 << i
                break
        else:
            trips.append(1 << i)
    return len(trips)
    best = [0] * size
    for mask in range(1, size):
        low = mask & -mask
        rest = mask ^ low
        sub = rest
        top = n
        while True:
            if ok[sub | low]:
                v = best[rest ^ sub] + 1
                if v < top:
                    top = v
            if not sub:
                break
            sub = (sub - 1) & rest
        best[mask] = top  # viz: set
    return best[size - 1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, cap = data[:3]
    weight = data[3:3 + n]
    pairs = [(data[3 + n + 2 * i], data[4 + n + 2 * i]) for i in range(m)]
    print(fewest_trips(cap, weight, pairs))


main()
