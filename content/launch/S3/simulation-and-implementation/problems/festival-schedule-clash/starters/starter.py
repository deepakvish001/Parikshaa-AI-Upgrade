import sys


def solve(events, out):
    # events: a list of (hall, "HH:MM", "HH:MM")
    # TODO: append the number of clash blocks, each block "hall HH:MM HH:MM", then "hall busy"
    pass


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    events = [(int(data[1 + 3 * i]), data[2 + 3 * i], data[3 + 3 * i]) for i in range(n)]
    out = []
    solve(events, out)
    sys.stdout.write("\n".join(out) + "\n")


main()
