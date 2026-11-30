import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, q, the n badges,
    # then the commands (b"R" k, b"F", b"D", b"A" x). Return the printed lines as strings.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
