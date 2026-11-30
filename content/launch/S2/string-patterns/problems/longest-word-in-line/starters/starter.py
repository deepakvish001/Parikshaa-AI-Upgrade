import sys


def longest_word(line):
    # Return the longest word of line. If several words are equally long, return the first one.
    # Words are separated by one or more spaces, and the line can start or end with spaces.
    # TODO: your code here
    return ""


def main():
    line = sys.stdin.readline().rstrip("\n")
    best = longest_word(line)
    sys.stdout.write(best + " " + str(len(best)) + "\n")


main()
