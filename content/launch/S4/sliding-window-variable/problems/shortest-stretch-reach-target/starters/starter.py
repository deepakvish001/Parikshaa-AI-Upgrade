import sys


def solve(n, S, a):
    # TODO: a[0..n-1] are the sales of days 1..n. Return the length of the shortest block of
    # days in a row whose total is at least S, or 0 if there is none.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    n, S = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    sys.stdout.write(str(solve(n, S, a)) + "\n")


main()
