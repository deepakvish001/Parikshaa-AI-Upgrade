import sys


def count_room_pairs(k, m, a):
    # Return the number of pairs that follow both rules.
    seen = {}
    total = 0
    for x in a:
        want = ((-x) % k, (-x) % m)
        total += seen.get(want, 0)  # viz: ask
        own = (x % k, x % m)
        seen[own] = seen.get(own, 0) + 1
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m = data[:3]
    print(count_room_pairs(k, m, data[3:]))


main()
