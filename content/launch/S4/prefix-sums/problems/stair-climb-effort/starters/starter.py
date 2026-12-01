import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, q, the n heights,
    # then q pairs l r. Return a list with the effort of each query, in order.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    answers = solve(data)
    sys.stdout.write("\n".join(map(str, answers)) + "\n")


main()
