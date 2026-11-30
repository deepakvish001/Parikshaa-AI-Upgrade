import sys


def main():
    data = sys.stdin.read().split()
    g, b = int(data[0]), int(data[1])       # viz: read
    bags = g // b                           # viz: bags
    loose = g % b                           # viz: loose
    print(bags, loose)                      # viz: print


main()
