import sys


def main():
    data = sys.stdin.read().split()
    length = int(data[0])                                   # viz: read
    width = int(data[1])
    line = "Plot: " + str(length) + " by " + str(width)     # viz: build
    print(line)                                             # viz: print


main()
