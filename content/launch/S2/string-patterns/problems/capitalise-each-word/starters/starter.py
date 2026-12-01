import sys


def capitalise_words(line):
    # Return line with the first letter of every word made a capital. Words are separated
    # by exactly one space; everything else stays as it is.
    # TODO: your code here
    return line


def main():
    line = sys.stdin.readline().rstrip("\n")
    sys.stdout.write(capitalise_words(line) + "\n")


main()
