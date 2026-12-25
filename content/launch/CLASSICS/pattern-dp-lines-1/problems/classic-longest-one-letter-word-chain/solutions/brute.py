import sys


def grows(short, long):
    if len(long) != len(short) + 1:
        return False
    i = 0
    for ch in long:
        if i < len(short) and short[i] == ch:
            i += 1
    return i == len(short)


def main():
    words = sys.stdin.read().split()[1:]

    def longest(word):
        best = 1
        for other in set(words):
            if grows(word, other):
                best = max(best, 1 + longest(other))
        return best

    print(max(longest(word) for word in set(words)))


main()
