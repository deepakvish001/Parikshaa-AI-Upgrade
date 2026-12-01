import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    p = [int(x) for x in data[1:1 + n]]
    best = 0
    # TODO: find the largest total of a block in which no value repeats
    sys.stdout.write(str(best) + "\n")


main()
