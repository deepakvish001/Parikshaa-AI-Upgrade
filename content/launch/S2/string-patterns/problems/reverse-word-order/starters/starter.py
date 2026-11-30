import sys


def reverse_words(line):
    # Return the words of line from the last to the first, with exactly one space between two words
    # and no space at the start or the end. The line can have extra spaces anywhere.
    # TODO: your code here
    return ""


def main():
    line = sys.stdin.readline().rstrip("\n")
    sys.stdout.write(reverse_words(line) + "\n")


main()
