import sys


def main():
    data = sys.stdin.read().split()
    text, word = data[0], data[1]
    best = None
    j = 0
    first = 0
    for i, ch in enumerate(text):
        if ch == word[j]:
            if j == 0:
                first = i
            j += 1
            if j == len(word):
                if best is None or i - first + 1 < len(best):
                    best = text[first:i + 1]
                j = 0
    print(best or "-")


main()
