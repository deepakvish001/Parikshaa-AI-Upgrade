import sys


def main():
    data = sys.stdin.read().split()
    b = int(data[0])                                # viz: read
    line = "Bus " + str(b) + " is leaving now."     # viz: build
    print(line)                                     # viz: print


main()
