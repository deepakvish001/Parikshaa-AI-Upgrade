import re
import sys

# Mistake: forgets to ignore case, so "The", "the" and "THE" are counted as 3 different words.
lines = sys.stdin.read().split("\n")
m = int(lines[0])
count = {}
for w in re.findall(r"[A-Za-z]+", "\n".join(lines[1:m + 1])):
    count[w] = count.get(w, 0) + 1
best = min(count, key=lambda w: (-count[w], w))
print(best.lower(), count[best])
print(len(count))
