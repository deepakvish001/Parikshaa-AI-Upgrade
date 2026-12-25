import sys


def two_cab_fare(cabs, rides):
    # cabs = [(x1, y1), (x2, y2)], rides[i] = (px, py, dx, dy, E, L, f).
    n = len(rides)
    full = (1 << n) - 1
    far = 10**9
    gap = [[abs(a[2] - b[0]) + abs(a[3] - b[1]) for b in rides] for a in rides]
    long = [abs(r[0] - r[2]) + abs(r[1] - r[3]) for r in rides]
    fare = [0] * (full + 1)
    for mask in range(1, full + 1):
        low = mask & -mask
        fare[mask] = fare[mask ^ low] + rides[low.bit_length() - 1][6]

    def sets_of(x, y):
        value = [0] * (full + 1)
        end = [far] * ((full + 1) * n)
        for i, r in enumerate(rides):
            arrive = abs(x - r[0]) + abs(y - r[1])
            if arrive <= r[5]:
                end[(1 << i) * n + i] = max(arrive, r[4]) + long[i]
        for mask in range(1, full + 1):
            base = mask * n
            free = [(j, rides[j][4], rides[j][5], long[j], (mask | 1 << j) * n + j) for j in range(n) if not mask >> j & 1]
            for i in range(n):
                time = end[base + i]
                if time == far:
                    continue
                value[mask] = fare[mask]
                row = gap[i]
                for j, ready, late, length, to in free:
                    arrive = time + row[j]
                    if arrive <= late:
                        done = (arrive if arrive > ready else ready) + length
                        if done < end[to]:
                            end[to] = done
        return value

    one = sets_of(*cabs[0])
    two = sets_of(*cabs[1])
    for bit in range(n):
        step = 1 << bit
        for mask in range(full + 1):
            if mask & step and two[mask ^ step] > two[mask] and two[mask] < 0:
                two[mask] = two[mask ^ step]
    best = 0
    for mask in range(full + 1):
        total = one[mask] + two[full ^ mask]  # viz: pair
        if total > best:
            best = total
    return best


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n = next(data)
    cabs = [(next(data), next(data)), (next(data), next(data))]
    rides = [tuple(next(data) for _ in range(7)) for _ in range(n)]
    print(two_cab_fare(cabs, rides))


main()
