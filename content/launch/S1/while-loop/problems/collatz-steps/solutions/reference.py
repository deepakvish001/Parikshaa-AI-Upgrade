import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                     # viz: read
    steps = 0
    while n != 1:
        if n % 2 == 0:
            n = n // 2
        else:
            n = 3 * n + 1
        steps = steps + 1                # viz: step
    print(steps)                         # viz: print


main()
