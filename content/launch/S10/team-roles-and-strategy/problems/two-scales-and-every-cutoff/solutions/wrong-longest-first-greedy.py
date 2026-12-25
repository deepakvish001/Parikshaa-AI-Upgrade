import sys


def finish_both(d, c):
    # d[i], c[i]: minutes and cut-off of lot i+1. Return the earliest finish of all lots, or -1.
    two = [0, 0]
    side_of = [[], []]
    for need, cut in sorted(zip(d, c), reverse=True):
        side = 0 if two[0] <= two[1] else 1
        two[side] += need
        side_of[side].append((cut, need))
    for lots in side_of:
        clock = 0
        for cut, need in sorted(lots):
            clock += need
            if clock > cut:
                return -1
    return max(two)
    loads = 1
    total = 0
    for cut, need in sorted(zip(c, d)):
        total += need
        first = (loads << need) & ((1 << (cut + 1)) - 1)  # viz: first
        low = max(0, total - cut)
        second = (loads >> low) << low  # viz: second
        loads = first | second
    for big in range((total + 1) // 2, total + 1):
        if (loads >> big) & 1 or (loads >> (total - big)) & 1:
            return big
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(finish_both(data[1:n + 1], data[n + 1:]))


main()
