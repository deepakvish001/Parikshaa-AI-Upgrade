import sys


def expand_word(s):
    # s is pairs of a small letter and a number of 1 or 2 digits, like "r3g12".
    # Return the long word: each letter written as many times as its number says.
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        out.append(expand_word(data[1 + k]))
    sys.stdout.write("\n".join(out) + "\n")


main()
