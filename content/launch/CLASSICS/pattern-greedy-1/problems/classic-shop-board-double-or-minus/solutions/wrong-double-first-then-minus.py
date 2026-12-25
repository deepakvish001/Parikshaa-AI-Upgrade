import sys


def fewest_presses(x, y):
    # The board shows x and must show y. Return the fewest presses.
    presses = 0
    while x < y:
        x *= 2
        presses += 1
    return presses + x - y


def main():
    x, y = map(int, sys.stdin.read().split())
    print(fewest_presses(x, y))


main()
