import sys


def first_char(s):
    # The first character is always at index 0.
    return s[0]


def last_char(s):
    # The last character is at index len(s) - 1, not len(s).
    return s[len(s) - 1]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s = data[1 + k].decode()
        n = len(s)
        first = first_char(s)
        last = last_char(s)  # viz: ends
        out.append(first + " " + last + " " + str(n))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
