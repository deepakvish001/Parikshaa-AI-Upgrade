import sys


def solve(data):
    # TODO: data[0] is n, then n times like b"9:5:0" (bytes).
    # Return the lines to print: the times from the earliest, each as HH:MM:SS.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
