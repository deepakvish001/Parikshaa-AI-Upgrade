import sys


def longer_word(a, b):
    # Return the longer of a and b. If they have the same length,
    # return the one that comes first in dictionary order.
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = data[1 + 2 * k].decode()
        b = data[2 + 2 * k].decode()
        out.append(longer_word(a, b))
    sys.stdout.write("\n".join(out) + "\n")


main()
