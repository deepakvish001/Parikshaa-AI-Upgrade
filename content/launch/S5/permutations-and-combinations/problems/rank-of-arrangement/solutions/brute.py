import sys
from itertools import permutations

# Brute force: walk through the arrangements of the sorted letters in dictionary order
# (itertools.permutations of a sorted list gives them in that order) until we meet the word.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    w = tuple(data[1 + q])
    for pos, p in enumerate(permutations(sorted(w)), start=1):
        if p == w:
            out.append(str(pos))
            break
print("\n".join(out))
