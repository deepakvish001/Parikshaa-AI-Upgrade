import sys


def append_all(a, b):
    # Add every value of b, in order, to the end of a. Change the list a itself.
    # TODO: your code here
    pass


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(t) for t in data[1:1 + n]]
    m = int(data[1 + n])
    b = [int(t) for t in data[2 + n:2 + n + m]]
    append_all(a, b)
    sys.stdout.write(str(len(a)) + "\n" + " ".join(map(str, a)) + "\n")


main()
