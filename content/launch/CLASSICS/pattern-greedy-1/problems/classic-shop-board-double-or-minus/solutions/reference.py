import sys


def fewest_presses(x, y):
    # The board shows x and must show y. Return the fewest presses.
    presses = 0
    while y > x:
        presses += 1
        y = y // 2 if y % 2 == 0 else y + 1  # viz: back
    return presses + x - y


def main():
    x, y = map(int, sys.stdin.read().split())
    print(fewest_presses(x, y))


main()
