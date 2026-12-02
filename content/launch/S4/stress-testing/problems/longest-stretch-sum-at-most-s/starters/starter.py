import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, S = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    ans = 0
    # TODO: the length of the longest stretch whose total is at most S
    sys.stdout.write(str(ans) + "\n")


main()
