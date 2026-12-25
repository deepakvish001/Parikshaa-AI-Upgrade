import sys


def matching_groups(a):
    # Return the number of runs whose OR equals their length.
    groups = []  # [value, smallest start, largest start]
    total = 0
    for r, code in enumerate(a):
        fresh = [[code, r, r]]
        for value, low, high in groups:  # largest starts first
            value |= code
            if fresh[-1][0] == value:
                fresh[-1][1] = low
            else:
                fresh.append([value, low, high])
        groups = fresh  # viz: end
        for value, low, high in groups:
            start = r + 1 - value
            if low <= start <= high:
                total += 1  # viz: hit
                break
    return total


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(matching_groups(data[1:]))


main()
