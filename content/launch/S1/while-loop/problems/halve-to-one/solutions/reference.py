import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])            # viz: read
    steps = 0
    while n > 1:
        n = n // 2
        steps += 1              # viz: halve
    print(steps)                # viz: print


main()
