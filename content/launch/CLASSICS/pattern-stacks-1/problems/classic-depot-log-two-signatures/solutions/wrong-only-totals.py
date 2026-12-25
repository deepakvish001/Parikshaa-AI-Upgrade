import sys


def main():
    log = sys.stdin.read().strip()
    print(abs(2 * log.count("(") - log.count(")")))


main()
