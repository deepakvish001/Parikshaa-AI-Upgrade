import sys
from itertools import product


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    ranges = [range(data[1 + 2 * i], data[2 + 2 * i] + 1) for i in range(n)]
    sets = [sum(1 << i for i in range(start, n, 2)) for start in (0, 1)]
    picks = [[i for i in range(n) if s >> i & 1] for s in sets]
    total = 0
    for day in product(*ranges):
        total += max(sum(day[i] for i in pick) for pick in picks)
    print(total % 1000000007)


main()
