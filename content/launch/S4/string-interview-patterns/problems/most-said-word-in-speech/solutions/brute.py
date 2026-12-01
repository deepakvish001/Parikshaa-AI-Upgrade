import re
import sys

# Plainly correct: find every run of letters in the whole speech, make it small case, count with a
# dictionary, and pick the word with the largest count, the smallest word on a tie.
lines = sys.stdin.read().split("\n")
m = int(lines[0])
words = re.findall(r"[a-z]+", "\n".join(lines[1:m + 1]).lower())
count = {}
for w in words:
    count[w] = count.get(w, 0) + 1
best = min(count, key=lambda w: (-count[w], w))
print(best, count[best])
print(len(count))
