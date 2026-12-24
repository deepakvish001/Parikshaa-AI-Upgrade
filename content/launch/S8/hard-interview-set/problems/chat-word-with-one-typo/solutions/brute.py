import sys


def main():
    text, word = sys.stdin.read().split()
    found, first = 0, -1
    for i in range(len(text) - len(word) + 1):
        wrong = 0
        for a, b in zip(text[i:i + len(word)], word):
            if a != b:
                wrong += 1
                if wrong == 2:
                    break
        if wrong < 2:
            found += 1
            if first < 0:
                first = i + 1
    print(found, first)


main()
