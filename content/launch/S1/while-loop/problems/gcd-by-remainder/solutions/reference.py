import sys


def main():
    data = sys.stdin.read().split()
    a, b = int(data[0]), int(data[1])    # viz: read
    while b != 0:
        r = a % b
        a = b
        b = r                            # viz: round
    print(a)                             # viz: print


main()
