import sys


def main():
    data = sys.stdin.read().split()
    a, b = int(data[0]), int(data[1])     # viz: read
    bigger = a                            # viz: guess
    if b > bigger:                        # viz: check
        bigger = b                        # viz: take
    print(bigger)                         # viz: print


main()
