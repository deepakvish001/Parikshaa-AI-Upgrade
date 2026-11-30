import sys


def solve(row):
    # TODO: row is the list of colour codes. Return 2 lists:
    # the colour of every block of equal neighbours, and the length of every block.
    return [], []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    row = [int(t) for t in data[1:1 + n]]
    colours, lengths = solve(row)
    sys.stdout.write(" ".join(map(str, colours)) + "\n" + " ".join(map(str, lengths)) + "\n")


main()
