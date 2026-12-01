import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then the q commands
    # (add id t, cancel id, send). Return 1 line for every send: the id, or IDLE.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
