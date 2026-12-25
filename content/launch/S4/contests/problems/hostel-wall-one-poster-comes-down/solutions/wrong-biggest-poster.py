import sys


def remove_one(R, C, posters):
    # posters is a list of (r1, c1, r2, c2), rows and columns from 1. Return (bare, number).
    diff = [[0] * (C + 2) for _ in range(R + 2)]
    for r1, c1, r2, c2 in posters:
        diff[r1][c1] += 1
        diff[r1][c2 + 1] -= 1
        diff[r2 + 1][c1] -= 1
        diff[r2 + 1][c2 + 1] += 1
    bare = 0
    column = [0] * C
    single = [[0] * (C + 1)]
    for r in range(1, R + 1):
        column = list(map(add, column, diff[r][1 : C + 1]))
        counts = list(accumulate(column))
        bare += counts.count(0)
        marks = accumulate([1 if x == 1 else 0 for x in counts], initial=0)
        single.append(list(map(add, single[-1], marks)))
    best, who = -1, 0
    for i, (r1, c1, r2, c2) in enumerate(posters):
        low, high = single[r2], single[r1 - 1]
        alone = low[c2] - low[c1 - 1] - high[c2] + high[c1 - 1]  # viz: ask
        size = (r2 - r1 + 1) * (c2 - c1 + 1)
        if size > best:
            best, who, freed = size, i + 1, alone
    return bare + freed, who


def main():
    data = sys.stdin.read().split()
    R, C, k = int(data[0]), int(data[1]), int(data[2])
    nums = list(map(int, data[3:]))
    posters = list(zip(nums[0::4], nums[1::4], nums[2::4], nums[3::4]))
    print(*remove_one(R, C, posters))


from itertools import accumulate
from operator import add

main()
