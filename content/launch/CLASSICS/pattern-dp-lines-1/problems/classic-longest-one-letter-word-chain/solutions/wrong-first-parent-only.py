import sys


def longest_chain(words):
    # words is a list of lowercase strings. Return the length of the longest chain.
    best = {}
    for word in sorted(words, key=len):
        length = 1
        for cut in range(len(word)):
            shorter = word[:cut] + word[cut + 1:]
            if shorter in best:
                length = best[shorter] + 1
                break
        best[word] = length
    return max(best.values())


def main():
    words = sys.stdin.read().split()[1:]
    print(longest_chain(words))


main()
