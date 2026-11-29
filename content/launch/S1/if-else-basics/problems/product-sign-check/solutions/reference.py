import sys


def main():
    data = sys.stdin.read().split()
    a, b = int(data[0]), int(data[1])     # viz: read
    p = a * b                             # viz: product
    if p > 0:
        print("POSITIVE")                 # viz: print
    else:
        if p < 0:
            print("NEGATIVE")
        else:
            print("ZERO")


main()
