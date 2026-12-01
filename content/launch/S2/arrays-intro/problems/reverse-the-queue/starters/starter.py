import sys


def reverse_queue(a):
    # Return a new list with the tokens of a, from the back of the queue to the front.
    n = len(a)
    r = [0] * n
    # TODO: your code here
    return r


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    r = reverse_queue(a)
    sys.stdout.write(" ".join(map(str, r)) + "\n")


main()
