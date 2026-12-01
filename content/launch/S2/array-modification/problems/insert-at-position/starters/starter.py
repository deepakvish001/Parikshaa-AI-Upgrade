import sys


def insert_at(a, size, p, x):
    # a holds size heights and has one free box at the end (len(a) == size + 1).
    # Put x so that it becomes the p-th pot (p counts from 1), shifting the rest one box right.
    # Change a itself: main prints all size + 1 boxes after the call.
    # TODO: your code here
    pass


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]] + [0]
    p, x = int(data[1 + n]), int(data[2 + n])
    insert_at(a, n, p, x)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
