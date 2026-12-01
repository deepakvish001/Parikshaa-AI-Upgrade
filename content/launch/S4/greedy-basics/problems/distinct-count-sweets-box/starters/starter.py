import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    c = [int(x) for x in data[1:1 + n]]
    removed = 0
    # TODO: the fewest sweets to take out so that no 2 kinds left have the same count
    sys.stdout.write(str(removed) + "\n")


main()
