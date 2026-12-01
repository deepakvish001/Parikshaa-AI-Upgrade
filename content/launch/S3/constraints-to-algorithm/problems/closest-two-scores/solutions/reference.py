import sys


def closest_gap(a):
    a.sort()                              # after sorting, the closest pair sits side by side
    best = a[1] - a[0]                    # viz: first
    for i in range(1, len(a) - 1):
        gap = a[i + 1] - a[i]             # viz: gap
        if gap < best:
            best = gap                    # viz: better
    return best


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))
    sys.stdout.write(str(closest_gap(a)) + "\n")


main()
