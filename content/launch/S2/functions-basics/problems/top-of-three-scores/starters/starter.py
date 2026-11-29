import sys


def max_of_two(x, y):
    # Return the bigger of x and y.
    # TODO: your code here
    return 0


def max_of_three(a, b, c):
    # Return the biggest of a, b and c. Tip: use max_of_two twice.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a, b, c = (int(x) for x in data[1 + 3 * k: 4 + 3 * k])
        out.append(str(max_of_three(a, b, c)))
    sys.stdout.write("\n".join(out) + "\n")


main()
