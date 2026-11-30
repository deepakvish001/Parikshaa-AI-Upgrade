import sys


def letter_counts(w):
    # 26 boxes: box 0 counts 'a', box 1 counts 'b', and so on.
    count = [0] * 26
    for c in w:
        count[ord(c) - ord("a")] += 1
    return count


def count_anagram_pairs(words):
    n = len(words)
    sigs = []
    for i in range(n):
        sigs.append(letter_counts(words[i]))  # viz: sig
    pairs = 0
    for i in range(n):
        for j in range(i + 1, n):
            if sigs[i] == sigs[j]:
                pairs += 1  # viz: pair
    return pairs


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    words = data[1:n + 1]
    print(count_anagram_pairs(words))


main()
