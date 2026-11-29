import sys


def digit_sum(s):
    # Return the sum of the digits in s ('7' is worth 7).
    # TODO: your code here
    return 0


def letter_count(s):
    # Return how many characters of s are letters (capital or small).
    # TODO: your code here
    return 0


def main():
    s = sys.stdin.readline().strip()
    sys.stdout.write(str(digit_sum(s)) + " " + str(letter_count(s)) + "\n")


main()
