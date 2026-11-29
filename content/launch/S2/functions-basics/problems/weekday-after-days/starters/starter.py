import sys


def day_name(d):
    # Return the name of day number d: 0 is "Monday", 1 is "Tuesday", ..., 6 is "Sunday".
    # TODO: your code here
    return ""


def day_after(d, k):
    # Return the day number (0 to 6) that comes k days after day d.
    # TODO: your code here
    return 0


def solve(tokens, out):
    # One test case: read today's day number and k, print the name of the day after k days.
    d = int(next(tokens))
    k = int(next(tokens))
    out.append(day_name(day_after(d, k)))


def main():
    tokens = iter(sys.stdin.buffer.read().split())
    t = int(next(tokens))
    out = []
    for _ in range(t):
        solve(tokens, out)
    sys.stdout.write("\n".join(out) + "\n")


main()
