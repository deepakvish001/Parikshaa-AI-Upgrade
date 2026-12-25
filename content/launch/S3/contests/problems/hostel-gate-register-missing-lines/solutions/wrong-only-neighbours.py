import sys


def missing_lines(log):
    return sum(1 for x, y in zip(log, log[1:]) if x == y)


def main():
    print(missing_lines(sys.stdin.read().split()[0]))


main()
