import sys


def read_chit(s, k):
    return s[::-k][1:-1]


def main():
    s = sys.stdin.readline().strip()
    k = int(sys.stdin.readline())
    print(read_chit(s, k))


main()
