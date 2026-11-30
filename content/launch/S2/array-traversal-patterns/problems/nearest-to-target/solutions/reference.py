import sys


def nearest_to_target(a, t):
    # Start from box 0. A value wins if its gap to t is smaller, or the gap is equal and the value is smaller.
    best = a[0]
    best_gap = a[0] - t
    if best_gap < 0:
        best_gap = -best_gap
    for i in range(1, len(a)):
        gap = a[i] - t
        if gap < 0:
            gap = -gap
        if gap < best_gap or (gap == best_gap and a[i] < best):  # viz: look
            best = a[i]
            best_gap = gap  # viz: closer
    return best


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    t = int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    sys.stdout.write(str(nearest_to_target(a, t)) + "\n")


main()
