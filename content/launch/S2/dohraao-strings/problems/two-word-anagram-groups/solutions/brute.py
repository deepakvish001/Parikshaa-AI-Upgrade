import sys

# Brute force: for every pair i < j, check from scratch that the two words have the same length and
# that every letter a..z appears the same number of times in both. Each pair recounts both words.
data = sys.stdin.read().split()
n = int(data[0])
words = data[1:n + 1]
pairs = 0
for i in range(n):
    for j in range(i + 1, n):
        a, b = words[i], words[j]
        if len(a) != len(b):
            continue
        same = True
        for ch in "abcdefghijklmnopqrstuvwxyz":
            if a.count(ch) != b.count(ch):
                same = False
                break
        if same:
            pairs += 1
print(pairs)
