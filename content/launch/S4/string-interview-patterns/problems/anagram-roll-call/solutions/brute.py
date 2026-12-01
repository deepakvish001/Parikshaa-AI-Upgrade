import sys

# Plainly correct: 2 words are anagrams when their sorted copies are equal. Compare every called
# word with every wall word.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
wall = data[2:2 + n]
for call in data[2 + n:2 + n + q]:
    print(sum(1 for w in wall if sorted(w) == sorted(call)))
