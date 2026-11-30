import sys


def main():
    data = sys.stdin.read().split()
    item, p = data[0], int(data[1])           # viz: read
    tag = item + ": Rs. " + str(p) + "/-"     # viz: build
    print(tag)                                # viz: print


main()
