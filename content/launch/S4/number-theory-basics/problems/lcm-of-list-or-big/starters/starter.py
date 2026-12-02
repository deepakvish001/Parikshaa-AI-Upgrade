import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then a[1..n].
    # Return the line to print: the lcm of all the periods, or BIG if it is above 10^18.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
