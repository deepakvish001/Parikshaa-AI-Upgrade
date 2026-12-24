import sys


def longest_run(n, d, length):
    # Return the largest number of planks in a rail.
    from bisect import bisect_right

    ends = []
    for x in length:
        k = bisect_right(ends, x - d)
        if k == len(ends):
            ends.append(x)  # viz: longer
        elif x < ends[k]:
            ends[k] = x  # viz: lower
    return len(ends)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(longest_run(data[0], data[1], data[2:]))


main()
