import sys


def main():
    data = sys.stdin.read().split()
    secret, guess = data[0], data[1]
    left = {}
    for s in secret:
        left[s] = left.get(s, 0) + 1
    placed = misplaced = 0
    for s, g in zip(secret, guess):
        if s == g:
            placed += 1
        elif left.get(g, 0) > 0:
            misplaced += 1
            left[g] -= 1
    print(placed, misplaced)


main()
