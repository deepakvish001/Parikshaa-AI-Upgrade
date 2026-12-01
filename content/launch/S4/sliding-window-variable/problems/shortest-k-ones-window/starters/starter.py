import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    s = data[2]
    # TODO: among the shortest stretches with exactly k lit lamps, find the smallest one
    # in dictionary order, or NONE
    answer = ""
    sys.stdout.write(answer + "\n")


main()
