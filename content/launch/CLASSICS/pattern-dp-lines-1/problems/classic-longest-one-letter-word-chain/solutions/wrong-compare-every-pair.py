import sys


def longest_chain(words):
    # words is a list of lowercase strings. Return the length of the longest chain.
    order = sorted(words, key=len)
    best = [1] * len(order)
    for i, word in enumerate(order):
        for j in range(i):
            short = order[j]
            if len(short) + 1 != len(word):
                continue
            at = 0
            for ch in word:
                if at < len(short) and short[at] == ch:
                    at += 1
            if at == len(short):
                best[i] = max(best[i], best[j] + 1)
    return max(best)


def main():
    words = sys.stdin.read().split()[1:]
    print(longest_chain(words))


main()
