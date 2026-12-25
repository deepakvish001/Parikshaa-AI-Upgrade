import sys


def main():
    data = sys.stdin.read().split()
    values = sorted(int(x) for x in data[2:])
    print(*values)


main()
