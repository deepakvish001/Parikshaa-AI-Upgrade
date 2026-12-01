import sys


def sort_count(f, lo, hi):
    # Sorts f[lo:hi] and returns how many pairs i < j in it have f[i] > f[j]:
    # a rider who left later and finished strictly earlier.
    if hi - lo == 1:
        done = 0  # viz: base
        return done
    mid = (lo + hi) // 2
    # Leap of faith: both halves come back sorted, with their own pairs counted.
    left = sort_count(f, lo, mid)
    right = sort_count(f, mid, hi)
    # Count the pairs across the halves while merging.
    merged = []
    i, j = lo, mid
    cross = 0
    while i < mid and j < hi:
        if f[i] <= f[j]:
            merged.append(f[i])  # equal finish times are not an overtake
            i += 1
        else:
            merged.append(f[j])
            cross += mid - i  # f[j] beats every rider still waiting in the left half
            j += 1
    merged.extend(f[i:mid])
    merged.extend(f[j:hi])
    f[lo:hi] = merged
    total = left + right + cross  # viz: merge
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n, g, dist = int(data[0]), int(data[1]), int(data[2])
    # Rider k (from 0) starts at k * g seconds and rides dist km at p seconds per km.
    f = [k * g + dist * int(data[3 + k]) for k in range(n)]
    print(sort_count(f, 0, n))


main()
