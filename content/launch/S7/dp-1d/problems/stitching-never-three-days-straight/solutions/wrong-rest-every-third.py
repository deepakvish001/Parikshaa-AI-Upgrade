import sys


def best_stitching(earn):
    return max(sum(v for i, v in enumerate(earn) if i % 3 != r) for r in range(3))


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(best_stitching(data[1:]))


main()
