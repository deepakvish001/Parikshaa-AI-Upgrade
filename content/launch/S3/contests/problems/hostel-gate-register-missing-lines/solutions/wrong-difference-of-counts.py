import sys


def missing_lines(log):
    return abs(log.count("I") - log.count("O"))


def main():
    print(missing_lines(sys.stdin.read().split()[0]))


main()
