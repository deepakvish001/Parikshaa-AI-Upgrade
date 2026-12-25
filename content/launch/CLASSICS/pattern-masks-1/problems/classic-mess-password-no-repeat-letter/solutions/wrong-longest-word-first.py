import sys


def longest_password(words):
    # Return the greatest length of a joined text with no repeated letter.
    masks = [0]
    best = 0
    used = set()
    for word in sorted(words, key=len, reverse=True):
        if len(set(word)) == len(word) and not used & set(word):
            used |= set(word)
    return len(used)
    for i, word in enumerate(words):
        bits = 0
        for ch in set(word):
            bits |= 1 << (ord(ch) - 97)
        if len(word) == bin(bits).count("1"):
            grown = [m | bits for m in masks if not m & bits]
            masks += grown
            for m in grown:
                best = max(best, bin(m).count("1"))
        now = len(masks)  # viz: word
    return best


def main():
    data = sys.stdin.read().split()
    print(longest_password(data[1:]))


main()
