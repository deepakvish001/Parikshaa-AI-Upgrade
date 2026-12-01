import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, m, q, then the
    # questions "P r c" or "S k". Return 1 line per question: the seat number,
    # or "row col".
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
