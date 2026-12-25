import sys


def score_guess(secret, guess):
    # Return (placed, misplaced).
    balance = [0] * 10
    placed = misplaced = 0
    for i in range(len(secret)):
        s = ord(secret[i]) - 48
        g = ord(guess[i]) - 48
        if s == g:
            placed += 1  # viz: hit
        else:
            if balance[s] < 0:
                misplaced += 1
            balance[s] += 1
            if balance[g] > 0:
                misplaced += 1
            balance[g] -= 1  # viz: miss
    return placed, misplaced


def main():
    data = sys.stdin.read().split()
    print(*score_guess(data[0], data[1]))


main()
