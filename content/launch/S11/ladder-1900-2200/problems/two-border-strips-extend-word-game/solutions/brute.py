import sys


def grundies(word):
    pieces = {word[i:j] for i in range(len(word)) for j in range(i + 1, len(word) + 1)}
    value = {}
    for piece in sorted(pieces, key=len, reverse=True):
        seen = {value[piece + c] for c in "abcdefghijklmnopqrstuvwxyz" if piece + c in value}
        g = 0
        while g in seen:
            g += 1
        value[piece] = g
    return list(value.values())


def main():
    a, b = sys.stdin.read().split()
    second = grundies(b)
    print(sum(1 for x in grundies(a) for y in second if x != y))


main()
