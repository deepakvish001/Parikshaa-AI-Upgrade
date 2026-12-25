import sys


def read_chit(s, k):
    return s[-2:0:-k]


def main():
    s = sys.stdin.readline().strip()
    k = int(sys.stdin.readline())
    print(read_chit(s, k))


main()
