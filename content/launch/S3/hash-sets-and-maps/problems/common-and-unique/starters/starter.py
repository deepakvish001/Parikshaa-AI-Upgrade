import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, m, the n ids of A,
    # then the m ids of B. Return 3 lines "count id id ...": in both, only in A, only in B.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
