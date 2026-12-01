import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    c = [int(x) for x in data[2:2 + n]]
    total = 0
    # TODO: count the blocks in which no colour appears more than k times
    sys.stdout.write(str(total) + "\n")


main()
