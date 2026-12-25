import sys


def signal_letter(k, m):
    # Return the letter at position m of the message after k rounds.
    flipped = False
    while True:
        middle = 1 << (k - 1)
        if m == middle:  # viz: round
            break
        if m > middle:
            m -= middle
            flipped = not flipped
        k -= 1
    letter = chr(96 + k)
    return letter.upper() if flipped else letter


def main():
    k, m = map(int, sys.stdin.read().split())
    print(signal_letter(k, m))


main()
