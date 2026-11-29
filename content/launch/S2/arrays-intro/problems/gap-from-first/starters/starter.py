import sys


def gap_from_first(a):
    # Return a new list: box i holds a[i] minus the first day's delay a[0].
    n = len(a)
    b = [0] * n
    # TODO: your code here
    return b


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    b = gap_from_first(a)
    sys.stdout.write(" ".join(map(str, b)) + "\n")


main()
