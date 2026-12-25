import sys
from bisect import bisect_left, bisect_right


def count_tales(d, p):
    # Return the number of different believed tales modulo 1000000007.
    mod = 1000000007
    marks = sorted(set(p))
    size = len(marks)
    tree = [0] * (size + 1)
    ending = [0] * size
    total = 0
    for x in p:
        at = bisect_left(marks, x)
        if ending[at]:
            continue
        low = bisect_left(marks, x - d)
        high = bisect_right(marks, x + d)
        near = 1
        i = high
        while i:
            near += tree[i]
            i &= i - 1
        i = low
        while i:
            near -= tree[i]
            i &= i - 1
        near %= mod
        change = near - ending[at]
        ending[at] = near
        total = (total + change) % mod  # viz: day
        i = at + 1
        while i <= size:
            tree[i] += change
            i += i & -i
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_tales(data[1], data[2:]))


main()
