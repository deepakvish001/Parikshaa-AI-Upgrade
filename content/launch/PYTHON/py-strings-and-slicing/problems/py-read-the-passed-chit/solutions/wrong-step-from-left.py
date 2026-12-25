import sys


def read_chit(s, k):
    return s[1:-1:k][::-1]


def main():
    s = sys.stdin.readline().strip()
    k = int(sys.stdin.readline())
    print(read_chit(s, k))


main()
