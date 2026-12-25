import sys
from itertools import combinations


def fits(word, text):
    at = iter(text)
    return all(ch in at for ch in word)


def main():
    a, b, c = sys.stdin.read().split()
    for size in range(len(a), 0, -1):
        for word in combinations(a, size):
            if fits(word, b) and fits(word, c):
                print(size)
                return
    print(0)


main()
