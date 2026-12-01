import sys


def above_average(v):
    # Return a NEW list with the values strictly above the average, in the same order.
    # Tip: compare x * n with the total instead of dividing.
    above = []
    # TODO: your code here
    return above


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    v = [int(t) for t in data[1:1 + n]]
    above = above_average(v)
    sys.stdout.write(str(len(above)) + "\n" + " ".join(map(str, above)) + "\n")


main()
