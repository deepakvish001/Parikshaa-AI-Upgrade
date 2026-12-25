import sys


KEYS = ["", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"]


def keypad_words(digits):
    # digits holds keys 2 to 9. Return the list of all words in dictionary order.
    words = []
    word = []

    def go(i):
        if i == len(digits):
            words.append("".join(word))  # viz: save
            return
        first = (int(digits[i]) - 2) * 3
        size = 4 if digits[i] in "79" else 3
        for letter in "abcdefghijklmnopqrstuvwxyz"[first:first + size]:
            word.append(letter)
            go(i + 1)
            word.pop()

    go(0)
    return words


def main():
    digits = sys.stdin.read().split()[0]
    print("\n".join(keypad_words(digits)))


main()
