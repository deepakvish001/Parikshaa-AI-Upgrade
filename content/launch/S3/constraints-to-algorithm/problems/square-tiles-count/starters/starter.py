import sys


def solve(data):
    # TODO: data is every number of the input as a list of strings.
    # Return the lines to print. n reaches 10^18: counting sizes one by one is far too slow.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
