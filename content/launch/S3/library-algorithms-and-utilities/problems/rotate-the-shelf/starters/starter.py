import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, q, the n book ids,
    # then q operations (b"rotl" k, b"rotr" k or b"rev" l r). Return the final shelf as 1 line.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
