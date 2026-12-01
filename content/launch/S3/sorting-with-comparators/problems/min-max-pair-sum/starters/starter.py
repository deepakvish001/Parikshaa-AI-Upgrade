import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then 2n job times.
    # Return the smallest possible finishing time of the last machine.
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(f"{solve(data)}\n")


main()
