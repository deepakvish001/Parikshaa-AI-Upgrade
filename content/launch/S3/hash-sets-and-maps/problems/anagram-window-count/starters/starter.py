import sys


def solve(data):
    # TODO: data[0] is the strip s and data[1] is the word p, both as byte strings.
    # Return "count first": how many windows of length len(p) are jumbles of p, and the first
    # start (1-based), or "0 -1" if there is none.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(f"{solve(data)}\n")


main()
