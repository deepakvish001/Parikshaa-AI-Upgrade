import sys


def staircase(n):
    # Return the whole staircase as one string: n rows, row i has i '#' at the right end
    # of a width of n, with spaces on the left and no spaces after the last '#'.
    # End every row with "\n".
    # TODO: your code here
    return ""


def main():
    n = int(sys.stdin.read().split()[0])
    sys.stdout.write(staircase(n))


main()
