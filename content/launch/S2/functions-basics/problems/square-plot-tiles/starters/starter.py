import sys


def square(x):
    # Return the number of 1 x 1 tiles on a square plot with side x.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        out.append(str(square(a) + square(b)))
    sys.stdout.write("\n".join(out) + "\n")


main()
