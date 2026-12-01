import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    marks = [int(x) for x in data[1:1 + n]]
    total = 0
    # TODO: the fewest toffees in total
    sys.stdout.write(str(total) + "\n")


main()
