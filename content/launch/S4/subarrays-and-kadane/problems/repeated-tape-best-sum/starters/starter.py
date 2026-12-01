import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    v = [int(x) for x in data[2:2 + n]]   # the pattern, v[0..n-1]
    ans = 0
    # TODO: the largest total of a piece of the roll (k copies of v, at least 1 strip)
    sys.stdout.write(str(ans) + "\n")


main()
