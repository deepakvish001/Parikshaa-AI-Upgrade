import sys


def main():
    data = sys.stdin.read().split()
    secret, guess = data[0], data[1]
    present = set(secret)
    placed = misplaced = 0
    for s, g in zip(secret, guess):
        if s == g:
            placed += 1
        elif g in present:
            misplaced += 1
    print(placed, misplaced)


main()
