import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then q pairs l r.
    # Return the text to print: for each pair, how many lockers from l to r are open at the end.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
