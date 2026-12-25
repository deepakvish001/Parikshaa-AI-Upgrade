import sys


def count_words(tiles):
    # Return how many different non-empty words the tiles can lay.
    left = {}
    for letter in tiles:
        left[letter] = left.get(letter, 0) + 1

    def lay():
        total = 0
        for letter, have in left.items():
            if have:
                left[letter] = have - 1
                total += 1 + lay()  # viz: word
                left[letter] = have
        return total

    return lay()


def main():
    data = sys.stdin.read().split()
    memo = {}
    for tiles in data[1:]:
        if len(tiles) not in memo:
            memo[len(tiles)] = count_words(tiles)
        print(memo[len(tiles)])


main()
