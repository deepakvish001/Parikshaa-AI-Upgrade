import sys


def count_beats_first(a):
    # Return how many scores after the first one are strictly bigger than the first score.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(count_beats_first(a)) + "\n")


main()
