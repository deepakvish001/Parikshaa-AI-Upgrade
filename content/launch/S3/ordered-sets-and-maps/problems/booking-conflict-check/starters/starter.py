import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then n pairs l r.
    # Return 1 line per request, ACCEPT or REJECT, judged against the bookings accepted so far.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
