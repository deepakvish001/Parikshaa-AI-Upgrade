import sys


def longest_chain(words):
    # words is a list of lowercase strings. Return the length of the longest chain.
    best = {}
    for word in sorted(["".join(sorted(w)) for w in words], key=len):
        length = 1
        for cut in range(len(word)):
            shorter = word[:cut] + word[cut + 1:]
            length = max(length, best.get(shorter, 0) + 1)  # viz: cut
        best[word] = length
    return max(best.values())


def main():
    words = sys.stdin.read().split()[1:]
    print(longest_chain(words))


main()
