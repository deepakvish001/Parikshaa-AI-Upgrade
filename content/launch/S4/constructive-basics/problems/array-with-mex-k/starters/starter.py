import sys


def solve(n, k):
    # TODO: return n numbers from 0..10^9 (as one line, separated by spaces) whose MEX is
    # exactly k, or "-1" if that is impossible.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = [solve(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(t)]
    sys.stdout.write("\n".join(out) + "\n")


main()
