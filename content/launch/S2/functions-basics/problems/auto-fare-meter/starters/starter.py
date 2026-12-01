import sys


def fare(km):
    # Return the fare for a ride of km kilometres:
    # first 2 km: flat 30; km 3 to 10: 15 each; every km after 10: 12 each.
    # TODO: your code here
    return 0


def solve(tokens, out):
    # One test case: read one ride, print its fare.
    km = int(next(tokens))
    out.append(str(fare(km)))


def main():
    tokens = iter(sys.stdin.buffer.read().split())
    t = int(next(tokens))
    out = []
    for _ in range(t):
        solve(tokens, out)
    sys.stdout.write("\n".join(out) + "\n")


main()
