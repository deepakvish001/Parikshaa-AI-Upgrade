import sys


def main():
    address = sys.stdin.readline().rstrip("\n")   # viz: read-line
    label = "Deliver to: " + address              # viz: build
    print(label)                                  # viz: print


main()
