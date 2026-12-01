import sys


def solve(n):
    # TODO: return n different non-zero integers (as one line, separated by spaces) whose sum
    # is 0, or "-1" if that is impossible.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = [solve(int(data[i])) for i in range(1, t + 1)]
    sys.stdout.write("\n".join(out) + "\n")


main()
