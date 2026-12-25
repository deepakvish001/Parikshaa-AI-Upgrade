import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    here = total = 0
    ends = {0: 1}
    both = {}
    for weight in data[2:]:
        before = here
        here = (here + weight) % m
        total += ends.get(before, 0)
        ends[here] = ends.get(here, 0) + 1
        total += ends[here] - (here == 0)
        key = (here, weight % m)
        both[key] = both.get(key, 0) + 1
        total -= both[key]
    print(total)


main()
