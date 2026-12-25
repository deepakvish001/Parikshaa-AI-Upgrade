import sys


def count_stretches(p, q, a):
    # Return how many stretches of a have average exactly p/q.
    seen = {0: 1}
    key = 0
    found = 0
    for x in a:
        key += x - p // q
        found += seen.get(key, 0)  # viz: day
        seen[key] = seen.get(key, 0) + 1
    return found


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, q = data[1], data[2]
    print(count_stretches(p, q, data[3:]))


main()
