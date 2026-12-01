import sys

# Plainly correct: pull the vowels out in order, then write them back in reverse order into the
# same places. The other letters never move.
data = sys.stdin.read().split()
s = list(data[1])
spots = [i for i, c in enumerate(s) if c in "aeiouAEIOU"]
picked = [s[i] for i in spots]
picked.reverse()
for i, c in zip(spots, picked):
    s[i] = c
print("".join(s))
