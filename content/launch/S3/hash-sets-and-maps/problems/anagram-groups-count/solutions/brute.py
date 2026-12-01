import sys

# Plainly correct: 2 words are anagrams when every letter appears the same number of times in both.
# Put each word into the first earlier group whose first word is its anagram, else start a new group.
data = sys.stdin.read().split()
n = int(data[0])
words = data[1:1 + n]


def same_letters(a, b):
    if len(a) != len(b):
        return False
    return all(a.count(ch) == b.count(ch) for ch in "abcdefghijklmnopqrstuvwxyz")


groups = []
for w in words:
    for g in groups:
        if same_letters(g[0], w):
            g.append(w)
            break
    else:
        groups.append([w])
print(len(groups), max(len(g) for g in groups))
