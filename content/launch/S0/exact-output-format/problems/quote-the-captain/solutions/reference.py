import sys


def main():
    data = sys.stdin.read().split()
    name = data[0]                              # viz: read
    line = name + " said \"We will win\""       # viz: build
    print(line)                                 # viz: print


main()
