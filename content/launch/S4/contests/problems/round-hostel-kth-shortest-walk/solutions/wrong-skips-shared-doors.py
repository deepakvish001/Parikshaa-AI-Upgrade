import sys


def kth_walk(n, L, k, a):
    # Return the k-th smallest of the shorter-way distances between all pairs of doors.
    near = sorted(a)
    doors = near + [x + L for x in near]
    before = n * (n + 1) // 2  # for each door, the places up to and including it
    low, high = 0, L // 2
    while low < high:
        mid = (low + high) // 2
        ends = map(bisect_right, repeat(doors), map(mid.__add__, near))
        pairs = sum(ends) - sum(map(bisect_right, repeat(doors), near))
        if pairs >= k:  # viz: half
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = sys.stdin.read().split()
    n, L, k = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:]]
    print(kth_walk(n, L, k, a))


from bisect import bisect_right
from itertools import repeat

main()
