import sys


def smallest_gap(n, w):
    # Return the smallest difference between the two shares.
    total = sum(w)
    half = total // 2
    can = [0] * (half + 1)
    can[0] = 1
    best = 0
    for x in w:
        for s in range(half, x - 1, -1):
            if can[s - x]:
                can[s] = 1
        best = max(s for s in range(half + 1) if can[s])  # viz: crate
    return total - 2 * best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(smallest_gap(n, [int(x) for x in data[1:]]))


main()
