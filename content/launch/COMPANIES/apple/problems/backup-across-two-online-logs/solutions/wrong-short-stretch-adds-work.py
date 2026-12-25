import sys


def finish_minute(a, b, setup, need):
    # a, b: lists of (start, end) windows in time order.
    left = need
    i = j = 0
    while i < len(a) and j < len(b):
        low = max(a[i][0], b[j][0])
        high = min(a[i][1], b[j][1])
        useful = high - low - setup  # viz: meet
        if useful >= left:
            return low + setup + left  # viz: done
        if high > low:
            left -= useful
        if a[i][1] < b[j][1]:
            i += 1
        else:
            j += 1
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, setup, need = data[:4]
    pairs = list(zip(data[4::2], data[5::2]))
    print(finish_minute(pairs[:n], pairs[n:n + m], setup, need))


main()
