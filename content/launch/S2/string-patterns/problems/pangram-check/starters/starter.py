import sys


def count_missing(line):
    # Return how many of the 26 letters a to z do NOT appear in line.
    # A capital and its small letter are the same letter. Skip everything that is not a letter.
    # TODO: your code here
    return -1


def main():
    line = sys.stdin.readline().rstrip("\r\n")
    missing = count_missing(line)
    sys.stdout.write(("YES" if missing == 0 else str(missing)) + "\n")


main()
