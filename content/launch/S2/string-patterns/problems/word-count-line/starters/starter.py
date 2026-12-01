import sys


def count_words(line):
    # Return the number of words in line. Words are separated by one or more spaces,
    # and the line can start or end with spaces.
    # TODO: your code here
    return 0


def main():
    line = sys.stdin.readline().rstrip("\n")
    sys.stdout.write(str(count_words(line)) + "\n")


main()
