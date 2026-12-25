import sys


def count_even_matches(k, a):
    # Count the blocks of even length whose XOR is k.
    seen = [{}, {}]
    seen[0][0] = 1
    prefix = 0
    total = 0
    for i, x in enumerate(a, 1):
        prefix ^= x
        side = seen[i % 2]
        want = prefix ^ k
        total += side.get(want, 0)  # viz: round
        side[prefix] = side.get(prefix, 0) + 1
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_even_matches(data[1], data[2:]))


main()
