import sys


def tallest_stack(n, w, h):
    # Return the largest number of boards in one stack.
    from bisect import bisect_right

    ends = []
    for _, tall in sorted(zip(w, h), key=lambda b: (b[0], -b[1])):
        k = bisect_right(ends, tall)
        ends[k:k + 1] = [tall]
    return len(ends)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(tallest_stack(data[0], data[1::2], data[2::2]))


main()
