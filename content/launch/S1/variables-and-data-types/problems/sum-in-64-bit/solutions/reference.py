import sys


def main():
    data = sys.stdin.read().split()
    a, b = int(data[0]), int(data[1])   # viz: read
    total = a + b                       # viz: add
    print("Total: " + str(total))       # viz: print


main()
