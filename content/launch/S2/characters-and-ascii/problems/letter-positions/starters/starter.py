import sys


def position_of(c):
    # Return the alphabet position of the letter c: 'a' or 'A' is 1, 'z' or 'Z' is 26.
    # TODO: your code here
    return 0


def letter_positions(s):
    # Return a list with position_of every letter of s, in order.
    res = [0] * len(s)
    # TODO: your code here
    return res


def main():
    s = sys.stdin.readline().strip()
    res = letter_positions(s)
    sys.stdout.write(" ".join(map(str, res)) + "\n")


main()
