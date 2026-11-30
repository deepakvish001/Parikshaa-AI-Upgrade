import sys


def reset_negatives(a):
    # Set every negative value of the caller's list a to 0.
    # Return how many values you changed.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    count = reset_negatives(a)
    sys.stdout.write(str(count) + "\n" + " ".join(map(str, a)) + "\n")


main()
