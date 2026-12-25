import sys


def count_words(tiles):
    used = [False] * len(tiles)

    def lay():
        total = 0
        for i, letter in enumerate(tiles):
            if used[i] or (i > 0 and tiles[i - 1] == letter and not used[i - 1]):
                continue
            used[i] = True
            total += 1 + lay()
            used[i] = False
        return total

    return lay()


for word in sys.stdin.read().split()[1:]:
    print(count_words(word))
