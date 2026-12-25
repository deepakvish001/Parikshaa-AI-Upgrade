import sys


def matching_pairs(words):
    # Return the number of pairs i < j of matching cards.
    seen = {}
    pairs = 0
    for i, word in enumerate(words):
        counts = [0] * 26
        for letter in word:
            counts[ord(letter) - 97] += 1
        key = max(tuple(counts[s:] + counts[:s]) for s in range(26) if counts[s])
        before = seen.get(key, 0)
        pairs += before  # viz: card
        seen[key] = before + 1
    return pairs


def main():
    words = sys.stdin.read().split()[1:]
    print(matching_pairs(words))


main()
