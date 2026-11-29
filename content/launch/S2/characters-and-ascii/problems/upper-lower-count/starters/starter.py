import sys


def group_of(c):
    # Return 0 for a capital letter, 1 for a small letter, 2 for a digit, 3 for anything else.
    # TODO: your code here
    return 3


def count_groups(s):
    # Return a list of 4 counts: capitals, small letters, digits, others.
    cnt = [0, 0, 0, 0]
    # TODO: your code here
    return cnt


def main():
    s = sys.stdin.readline().rstrip("\r\n")
    cnt = count_groups(s)
    sys.stdout.write(" ".join(map(str, cnt)) + "\n")


main()
