import sys


def cubes(x):
    half = x * (x + 1) // 2
    return half * half


def open_sweets(l, r, d):
    # Return the sum of k*k*k for l <= k <= r where k is not a multiple of d.
    if r - l + 1 < d:
        return cubes(r) - cubes(l - 1)
    high = cubes(r) - d * d * d * cubes(r // d)
    low = cubes(l - 1) - d * d * d * cubes((l - 1) // d)
    total = high - low  # viz: ask
    return total


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(open_sweets(*(int(x) for x in data[1 + 3 * i:4 + 3 * i])))


main()
