import sys
from operator import and_


def count_bases(m, a):
    size = 1 << m
    good = [False] * size
    for x in a:
        good[x] = True
    for v in range(size - 1, -1, -1):
        if not good[v]:
            good[v] = sum(1 for b in range(m) if not v >> b & 1 and good[v | 1 << b]) >= 2
    return sum(good)
    common = [-1] * size
    for x in a:
        common[x] = x
    for b in range(m):
        step = 1 << b
        if step * step < size:
            parts = [(slice(s, size, 2 * step), slice(s + step, size, 2 * step)) for s in range(step)]
        else:
            parts = [(slice(s, s + step), slice(s + step, s + 2 * step)) for s in range(0, size, 2 * step)]
        for low, high in parts:
            common[low] = list(map(and_, common[low], common[high]))  # viz: merge
    return sum(1 for v in range(size) if common[v] == v)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_bases(data[1], data[2:]))


main()
