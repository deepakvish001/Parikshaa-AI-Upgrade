import sys


def main():
    data = sys.stdin.read().split()
    secret, guess = data[0], data[1]
    n = len(secret)
    used = [secret[i] == guess[i] for i in range(n)]
    placed = sum(used)
    misplaced = 0
    for i in range(n):
        if secret[i] == guess[i]:
            continue
        for j in range(n):
            if not used[j] and secret[j] == guess[i]:
                used[j] = True
                misplaced += 1
                break
    print(placed, misplaced)


main()
