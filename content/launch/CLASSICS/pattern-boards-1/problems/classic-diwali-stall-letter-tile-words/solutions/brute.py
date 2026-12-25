import sys
from itertools import permutations


def main():
    data = sys.stdin.read().split()
    for tiles in data[1:]:
        words = set()
        for length in range(1, len(tiles) + 1):
            for word in permutations(tiles, length):
                words.add(word)
        print(len(words))


main()
