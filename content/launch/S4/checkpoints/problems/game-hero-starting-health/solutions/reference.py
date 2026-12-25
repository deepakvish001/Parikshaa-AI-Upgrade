import sys


def start_health(goal, change):
    # Return the smallest starting health.
    total = 0
    lowest = 0
    for i, c in enumerate(change):
        total += c  # viz: room
        lowest = min(lowest, total)
    return max(1 - lowest, goal - total)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(start_health(data[1], data[2:]))


main()
