import sys


def find_dead(n, low, ask):
    # low is the number L. ask(i) is true if the button of bed i is dead. Return (first, last).
    # TODO: your code here
    return 1, 1


def main():
    n, low, s, length = map(int, sys.stdin.read().split())
    limit = (n + low - 1) // low + 2 * (low - 1).bit_length()
    used = [0]

    def ask(bed):
        used[0] += 1
        if used[0] > limit:
            print("Too many questions")
            sys.exit(0)
        return (bed - s) % n < length

    # call your function and print
    pass


main()
