import sys


def main():
    data = sys.stdin.read().split()
    b, w = int(data[0]), int(data[1])     # viz: read
    if w <= b:                            # viz: check
        left = b - w                      # viz: left
        print(left)                       # viz: print
    else:
        print("INSUFFICIENT")


main()
