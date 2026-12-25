# Wrong: takes the number of smaller unused letters from the alphabet, as if the letters
# of the word had no gaps between them.
from math import factorial


def rank(word, low):
    if not word:
        return 1
    smaller = ord(word[0]) - ord(low)
    smaller = min(smaller, len(word) - 1)
    rest = word[1:]
    return smaller * factorial(len(word) - 1) + (rank(rest, min(rest)) if rest else 1)


for _ in range(int(input())):
    w = input().strip()
    print(rank(w, min(w)))
