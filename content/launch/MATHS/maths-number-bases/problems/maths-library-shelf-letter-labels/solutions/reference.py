import sys


LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


def move_label(k, s, d):
    # Return the label d places after s, or "NONE".
    place = 0
    for i, ch in enumerate(s):
        place = place * k + LETTERS.index(ch) + 1  # viz: read
    place += d
    if place < 1:
        return "NONE"
    out = ""
    while place > 0:
        place -= 1
        out = LETTERS[place % k] + out  # viz: write
        place //= k
    return out


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(move_label(int(data[3 * i + 1]), data[3 * i + 2], int(data[3 * i + 3])))


main()
