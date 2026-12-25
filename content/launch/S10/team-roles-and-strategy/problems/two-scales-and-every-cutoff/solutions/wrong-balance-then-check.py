import sys


def finish_both(d, c):
    # d[i], c[i]: minutes and cut-off of lot i+1. Return the earliest finish of all lots, or -1.
    loads = 1  # bit x set: the first scale can have x minutes
    total = 0
    for cut, need in sorted(zip(c, d)):
        total += need
        if need > cut:
            return -1
        loads |= loads << need
    for big in range((total + 1) // 2, total + 1):
        if (loads >> big) & 1 or (loads >> (total - big)) & 1:
            return big if big <= max(c) else -1
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(finish_both(data[1:n + 1], data[n + 1:]))


main()
