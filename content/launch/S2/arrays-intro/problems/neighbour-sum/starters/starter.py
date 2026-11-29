import sys


def neighbour_sum(a):
    # Return a new list: box i holds the left neighbour plus the right neighbour.
    # A neighbour that does not exist counts as 0.
    n = len(a)
    b = [0] * n
    # TODO: your code here
    return b


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    b = neighbour_sum(a)
    sys.stdout.write(" ".join(map(str, b)) + "\n")


main()
