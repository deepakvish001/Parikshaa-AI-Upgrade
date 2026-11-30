import sys


def solve(data):
    # TODO: data is every token of the input: n, q, the n codes, then q pairs l r.
    # Return one answer per question: the XOR of the codes of lockers l..r.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    answers = solve(data)
    sys.stdout.write("\n".join(map(str, answers)) + "\n")


main()
