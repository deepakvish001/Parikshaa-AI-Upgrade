import sys


def main():
    data = sys.stdin.read().split()
    a, b = int(data[0]), int(data[1])       # viz: read
    r = (a % b + b) % b                     # viz: rem
    q = (a - r) // b                        # viz: floor
    print(q)                                # viz: print


main()
