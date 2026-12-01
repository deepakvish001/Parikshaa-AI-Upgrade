import sys


def solve(n, k, s):
    # TODO: s is a string of n characters "0"/"1". Return the longest run of 1s you can get by
    # changing at most k 0s to 1s.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    s = data[2].decode()
    sys.stdout.write(str(solve(n, k, s)) + "\n")


main()
