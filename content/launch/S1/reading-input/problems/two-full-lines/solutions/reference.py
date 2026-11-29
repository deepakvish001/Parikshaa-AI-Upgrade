import sys


def main():
    lines = sys.stdin.read().split("\n")
    first = lines[0]           # viz: read-first
    second = lines[1]          # viz: read-second
    print(second)              # viz: print-second
    print(first)               # viz: print-first


main()
