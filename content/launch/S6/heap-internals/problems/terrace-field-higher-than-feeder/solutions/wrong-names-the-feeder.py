import sys


def first_high_field(height):
    # height[0] is field 1. Return the field number, or 0.
    for field in range(2, len(height) + 1):
        feeder = field // 2
        if height[field - 1] > height[feeder - 1]:  # viz: check
            return feeder
    return 0


def main():
    data = sys.stdin.read().split()
    print(first_high_field([int(x) for x in data[1:]]))


main()
