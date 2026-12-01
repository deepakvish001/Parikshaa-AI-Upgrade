import sys


def reverse_first_k(a, k):
    # Reverse only the first k values of the list a, in place. The values from box k on stay.
    # Change a itself: main prints a after the call. Return nothing.
    # TODO: your code here
    pass


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    reverse_first_k(a, k)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
