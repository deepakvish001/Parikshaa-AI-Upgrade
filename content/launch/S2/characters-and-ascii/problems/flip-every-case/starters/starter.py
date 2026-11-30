import sys


def flip_letter(c):
    # Return c with its case flipped if it is a letter; return any other character unchanged.
    # TODO: your code here
    return c


def flip_line(s):
    # Return a new line where every character of s goes through flip_letter.
    # TODO: your code here
    return ""


def main():
    s = sys.stdin.readline().rstrip("\n")
    sys.stdout.write(flip_line(s) + "\n")


main()
