import sys

# Brute force: one pass over the message for every shortcut, rebuilding the word list each time.
# A word already replaced is never looked at again (done[j] = True).
lines = sys.stdin.read().split("\n")
k = int(lines[0])
pairs = [lines[i].split() for i in range(1, k + 1)]
words = lines[k + 1].split()
done = [False] * len(words)
for short, full in pairs:
    for j in range(len(words)):
        if not done[j] and words[j] == short:
            words[j] = full
            done[j] = True
print(" ".join(words))
