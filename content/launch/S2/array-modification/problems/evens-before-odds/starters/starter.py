import sys


def evens_first(a):
    # Return a new list: every even value of a in its old order, then every odd value
    # in its old order. main prints the list you return.
    # TODO: your code here
    return [0] * len(a)


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    b = evens_first(a)
    sys.stdout.write(" ".join(map(str, b)) + "\n")


main()
