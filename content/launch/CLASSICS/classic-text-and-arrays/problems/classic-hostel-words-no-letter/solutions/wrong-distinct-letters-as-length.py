import sys


def best_pair(words):
    # Return the largest product of lengths of two words with no common letter.
    masks = []
    for w in words:
        mask = 0
        for ch in set(w):
            mask |= 1 << (ord(ch) - 97)
        masks.append(mask)
    best = 0
    for i in range(len(words)):
        for j in range(i):
            score = bin(masks[i]).count("1") * bin(masks[j]).count("1")
            if masks[i] & masks[j] == 0 and score > best:
                best = score
    return best


def main():
    words = sys.stdin.read().split()[1:]
    print(best_pair(words))


main()
