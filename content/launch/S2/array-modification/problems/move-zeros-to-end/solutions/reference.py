import sys


def move_zeros_to_end(a):
    # read walks over every box; write is the next box for a value we keep.
    # Kept values are copied forward in order, then the tail is filled with zeros.
    write = 0
    for read in range(len(a)):
        if a[read] != 0:
            a[write] = a[read]  # viz: keep
            write += 1
    for i in range(write, len(a)):
        a[i] = 0  # viz: fill


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    move_zeros_to_end(a)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
