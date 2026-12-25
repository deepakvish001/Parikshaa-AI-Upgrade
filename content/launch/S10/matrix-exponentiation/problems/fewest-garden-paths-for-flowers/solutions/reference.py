import sys
from operator import add

NONE = -10**18


def join(row, matrix_columns, cap):
    out = []
    for col in matrix_columns:
        best = max(map(add, row, col))
        out.append(NONE if best < 0 else best if best < cap else cap)
    return out


def fewest_paths(k, paths, target):
    # paths holds (u, v, w) with plots numbered from 1.
    step = [[NONE] * k for _ in range(k)]
    for u, v, w in paths:
        step[u - 1][v - 1] = max(step[u - 1][v - 1], min(w, target))
    levels = []
    for _ in range(57):
        columns = list(zip(*step))
        levels.append(columns)
        step = [join(row, columns, target) for row in step]
    row = [0] + [NONE] * (k - 1)
    walked = 0
    for j in range(56, -1, -1):
        longer = join(row, levels[j], target)
        if max(longer) < target:
            row, walked = longer, walked + (1 << j)  # viz: jump
    return -1 if walked == 2**57 - 1 else walked + 1


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, m, target = data[:3]
    paths = [data[3 + 3 * i: 6 + 3 * i] for i in range(m)]
    print(fewest_paths(k, paths, target))


main()
