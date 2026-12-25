import sys


def most_matches(n, g, start, end):
    # Match i runs from start[i] to end[i]; g minutes are needed between two matches.
    order = sorted(range(n), key=lambda i: start[i])
    taken, free_at = 0, 0
    for i in order:
        if start[i] >= free_at:  # viz: look
            taken += 1
            free_at = end[i] + g  # viz: take
    return taken


def main():
    data = sys.stdin.read().split()
    n, g = int(data[0]), int(data[1])
    start = [int(data[2 + 2 * i]) for i in range(n)]
    end = [int(data[3 + 2 * i]) for i in range(n)]
    print(most_matches(n, g, start, end))


main()
