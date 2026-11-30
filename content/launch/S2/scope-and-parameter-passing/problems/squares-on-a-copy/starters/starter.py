import sys


def squared_copy(a):
    # Return a NEW list with the square of every value of a. Do not change a.
    # TODO: your code here
    return [0] * len(a)


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    lines = [" ".join(map(str, a))]
    b = squared_copy(a)
    lines.append(" ".join(map(str, b)))
    lines.append(" ".join(map(str, a)))  # prove that a did not change
    sys.stdout.write("\n".join(lines) + "\n")


main()
