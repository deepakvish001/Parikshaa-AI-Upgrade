import sys


def solve(n):
    # TODO: return the line for 1 festival: the first common beat, then a and b.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = [str(solve(int(data[1 + c]))) for c in range(t)]
    # TODO: print one line per festival.


main()
