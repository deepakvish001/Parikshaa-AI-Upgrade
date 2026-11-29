import sys


def first_char(s):
    # Return the first character of the word s.
    # TODO: your code here
    return "?"


def last_char(s):
    # Return the last character of the word s.
    # TODO: your code here
    return "?"


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s = data[1 + k].decode()
        out.append(first_char(s) + " " + last_char(s) + " " + str(len(s)))
    sys.stdout.write("\n".join(out) + "\n")


main()
