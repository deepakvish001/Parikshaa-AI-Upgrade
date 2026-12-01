import sys


def join_with_commas(values):
    # Return all the values as one string, joined by ", " (a comma and a space).
    # Nothing comes after the last value. Example: [12, -5, 0] gives "12, -5, 0".
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    values = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(join_with_commas(values) + "\n")


main()
