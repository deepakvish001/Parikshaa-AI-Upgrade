import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: q, then q lists,
    # each as k followed by k values. Return 1 line per list: its largest gap, or 0.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
