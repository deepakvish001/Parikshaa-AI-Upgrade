import sys


def first_in_order(a, b):
    # Return the word that comes first in dictionary order (by character codes),
    # or "EQUAL" if a and b are the same text.
    # TODO: your code here
    return "EQUAL"


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = data[1 + 2 * k].decode()
        b = data[2 + 2 * k].decode()
        out.append(first_in_order(a, b))
    sys.stdout.write("\n".join(out) + "\n")


main()
