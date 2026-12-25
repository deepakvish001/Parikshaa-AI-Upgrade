import sys


def main():
    data = sys.stdin.read().split()
    x = [int(v) for v in data[1:]]
    best = None
    for skip in range(len(x)):
        left = right = 0
        for i, v in enumerate(x):
            if i != skip:
                left = max(left, -v)
                right = max(right, v)
        ride = min(2 * left + right, left + 2 * right)
        if best is None or ride < best:
            best = ride
    print(best)


main()
