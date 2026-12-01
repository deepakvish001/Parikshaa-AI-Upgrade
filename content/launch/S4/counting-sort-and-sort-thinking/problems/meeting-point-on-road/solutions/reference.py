import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    x = [int(t) for t in data[1:1 + n]]
    x.sort()  # viz: sorted
    # Any point between the 2 middle houses is best; the smallest such point is the lower
    # middle house, index (n - 1) // 2 (for odd n it is the one middle house).
    p = x[(n - 1) // 2]  # viz: median
    total = 0
    for v in x:
        total += abs(v - p)  # viz: walk
    sys.stdout.write(f"{total} {p}\n")


main()
