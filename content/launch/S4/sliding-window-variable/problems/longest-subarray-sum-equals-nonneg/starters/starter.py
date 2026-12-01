import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, S = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    best = -1
    # TODO: find the length of the longest block with total exactly S (or keep -1)
    sys.stdout.write(str(best) + "\n")


main()
