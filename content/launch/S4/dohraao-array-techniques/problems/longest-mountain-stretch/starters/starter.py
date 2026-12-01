import sys


def solve(n, h):
    # TODO: h is the list of the n heights. Return the number of readings in the longest
    # stretch that strictly climbs and then strictly drops (0 if there is none).
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(solve(n, h)) + "\n")


main()
