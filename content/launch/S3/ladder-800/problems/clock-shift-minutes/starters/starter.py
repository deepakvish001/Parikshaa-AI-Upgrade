import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each command
    # the time b"HH:MM" and the number d. Return 1 line "HH:MM" per command.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
