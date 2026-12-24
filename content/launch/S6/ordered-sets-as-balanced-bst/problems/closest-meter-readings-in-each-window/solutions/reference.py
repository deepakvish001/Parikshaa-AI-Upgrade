import sys
from bisect import bisect_left, bisect_right, insort


def closest_readings(a, k):
    # Return (smallest_difference, how_many) for every group of k readings.
    vals = []
    gaps = []
    answers = []

    def drop(d):
        gaps.pop(bisect_left(gaps, d))

    for right, x in enumerate(a):
        i = bisect_right(vals, x)  # viz: add
        if 0 < i < len(vals):
            drop(vals[i] - vals[i - 1])
        if i > 0:
            insort(gaps, x - vals[i - 1])
        if i < len(vals):
            insort(gaps, vals[i] - x)
        vals.insert(i, x)
        if right >= k:
            old = a[right - k]
            j = bisect_left(vals, old)
            vals.pop(j)
            if j > 0:
                drop(old - vals[j - 1])
            if j < len(vals):
                drop(vals[j] - old)
            if 0 < j < len(vals):
                insort(gaps, vals[j] - vals[j - 1])
        if right >= k - 1:
            answers.append((gaps[0], bisect_right(gaps, gaps[0])))
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    for smallest, how_many in closest_readings(data[2:], data[1]):
        print(smallest, how_many)


main()
