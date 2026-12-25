import sys


def hides(piece, word):
    letters = iter(piece)
    return all(ch in letters for ch in word)


def main():
    data = sys.stdin.read().split()
    text, word = data[0], data[1]
    for size in range(len(word), len(text) + 1):
        for start in range(len(text) - size + 1):
            piece = text[start:start + size]
            if hides(piece, word):
                print(piece)
                return
    print("-")


main()
