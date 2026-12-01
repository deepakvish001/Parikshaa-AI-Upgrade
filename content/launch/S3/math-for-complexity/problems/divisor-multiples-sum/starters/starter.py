import sys


def solve(data):
    # TODO: data is every number of the input as a list of strings.
    # Return the list b_1, b_2, ..., b_n. n can be 10^5: count your steps first.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    b = solve(data)
    sys.stdout.write(" ".join(map(str, b)) + "\n")


main()
