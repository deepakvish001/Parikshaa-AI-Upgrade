import sys

# Wrong: calls two words anagrams when they have the same length and the same letter sum
# (a = 0, b = 1, ...). But ad and bc both have length 2 and sum 3, and they are not anagrams.
data = sys.stdin.read().split()
n = int(data[0])
words = data[1:n + 1]
key = [(len(w), sum(ord(c) - ord("a") for c in w)) for w in words]
pairs = 0
for i in range(n):
    for j in range(i + 1, n):
        if key[i] == key[j]:
            pairs += 1
print(pairs)
