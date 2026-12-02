import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, L = int(data[0]), int(data[1])
    p = [int(x) for x in data[2:2 + n]]
    ans = 0
    # TODO: the smallest distance between 2 different lamps along the loop
    sys.stdout.write(str(ans) + "\n")


main()
