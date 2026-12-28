import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        s = data[at + 2]
        at += 3
        for _ in range(s):
            n = data[at]
            text = data[at + 1:at + 1 + n]
            at += 1 + n
            guesses = []
            for i in range(n):
                guess = text[i]
                for j in range(i - 1, -1, -1):
                    if text[j] == text[i]:
                        guess = text[j + 1]
                        break
                guesses.append(guess)
            print(" ".join(map(str, guesses)))


main()
