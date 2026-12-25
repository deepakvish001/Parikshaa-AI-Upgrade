import sys


import bisect


def fewest_swaps(n, roll, left, right):
    # roll[i], left[i] and right[i] belong to student i; 0 means no junior. Return the fewest swaps.
    swaps = 0
    level = [1]
    while level:
        row = [roll[v] for v in level]
        order = sorted(range(len(row)), key=row.__getitem__)
        done = []
        for value in row:
            i = bisect.bisect_left(done, value)
            swaps += len(done) - i
            done.insert(i, value)
        seen = [True] * len(row)
        for start in range(len(row)):
            if seen[start]:
                continue
            at, length = start, 0
            while not seen[at]:
                seen[at] = True
                at = order[at]
                length += 1
            swaps += length - 1  # viz: cycle
        level = [c for v in level for c in (left[v], right[v]) if c]
    return swaps


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    roll = [0] + data[1:n + 1]
    left = [0] + data[n + 1::2]
    right = [0] + data[n + 2::2]
    print(fewest_swaps(n, roll, left, right))


main()
