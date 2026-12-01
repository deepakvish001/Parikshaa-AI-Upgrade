import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:1 + n]]
    count = 0
    # TODO: the most checkpoints whose steps go up and down in turn
    sys.stdout.write(str(count) + "\n")


main()
