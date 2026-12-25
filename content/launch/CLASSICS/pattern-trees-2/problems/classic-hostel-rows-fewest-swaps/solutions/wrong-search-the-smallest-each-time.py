import sys


def fewest_swaps(n, roll, left, right):
    # roll[i], left[i] and right[i] belong to student i; 0 means no junior. Return the fewest swaps.
    swaps = 0
    level = [1]
    while level:
        row = [roll[v] for v in level]
        for i in range(len(row)):
            small = i
            for j in range(i + 1, len(row)):
                if row[j] < row[small]:
                    small = j
            if small != i:
                row[i], row[small] = row[small], row[i]
                swaps += 1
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
