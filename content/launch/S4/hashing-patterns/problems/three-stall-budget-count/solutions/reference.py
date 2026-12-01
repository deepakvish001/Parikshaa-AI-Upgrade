import sys
from itertools import repeat


def main():
    data = sys.stdin.buffer.read().split()
    n, T = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    before = {}   # price -> how many stalls left of the middle stall j have that price
    ways = 0
    for j in range(n):
        # Stall j is the middle stall. For every right stall k > j the left stall must cost
        # T - a[j] - a[k]; before[...] says how many left stalls i < j have that price.
        need = [T - a[j] - x for x in a[j + 1:]]
        found = sum(map(before.get, need, repeat(0)))
        ways += found   # viz: middle
        before[a[j]] = before.get(a[j], 0) + 1   # viz: add
    print(ways)


main()
