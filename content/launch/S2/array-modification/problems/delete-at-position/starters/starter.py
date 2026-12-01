import sys


def delete_at(a, size, p):
    # Remove the p-th fare (p counts from 1) by moving every later fare one box to the left.
    # Change a itself and return the new size: main prints the first new_size boxes.
    # TODO: your code here
    return size


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    p = int(data[1 + n])
    new_size = delete_at(a, n, p)
    sys.stdout.write(" ".join(map(str, a[:new_size])) + "\n")


main()
