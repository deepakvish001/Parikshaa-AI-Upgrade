import sys


def solve(data):
    # TODO: data is every token of the input: n, q, the string s, then q pairs l r.
    # Return one answer per question: the number of vowels in s[l..r].
    return []


def main():
    data = sys.stdin.buffer.read().split()
    answers = solve(data)
    sys.stdout.write("\n".join(map(str, answers)) + "\n")


main()
