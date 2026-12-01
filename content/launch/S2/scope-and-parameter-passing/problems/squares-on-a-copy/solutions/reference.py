import sys


def squared_copy(a):
    # Write the squares into a new list b. a itself is only read, never written.
    b = [0] * len(a)  # viz: made
    for i in range(len(a)):
        b[i] = a[i] * a[i]  # viz: square
    return b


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
