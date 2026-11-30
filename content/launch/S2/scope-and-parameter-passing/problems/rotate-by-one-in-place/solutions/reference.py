import sys


def rotate_left_once(a):
    # Changes the caller's list itself. Save the first value before it is overwritten.
    first = a[0]  # viz: save
    for i in range(len(a) - 1):
        a[i] = a[i + 1]  # viz: shift
    a[len(a) - 1] = first  # viz: place


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    rotate_left_once(a)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
