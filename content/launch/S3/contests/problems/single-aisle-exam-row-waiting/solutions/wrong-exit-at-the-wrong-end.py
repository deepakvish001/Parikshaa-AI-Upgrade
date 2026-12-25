import sys


def total_waiting(t):
    latest = 0
    total = 0
    for x in reversed(t):
        latest = max(latest, x)
        total += latest - x  # viz: wait
    return total


def main():
    data = sys.stdin.read().split()
    print(total_waiting([int(x) for x in data[1:]]))


main()
