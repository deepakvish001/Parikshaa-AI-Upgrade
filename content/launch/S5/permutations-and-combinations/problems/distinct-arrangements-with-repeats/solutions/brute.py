import sys
from itertools import permutations

# Brute force: make all n! orders of the tiles, keep each word once with a set, sort.
s = sys.stdin.readline().strip()
words = sorted(set("".join(p) for p in permutations(s)))
words.append(str(len(words)))
print("\n".join(words))
