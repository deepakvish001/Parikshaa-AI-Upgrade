import sys
from itertools import islice, permutations

# Brute force: walk through the arrangements of the sorted letters in dictionary order
# (itertools.permutations of a sorted list gives them in that order) and stop at the k-th.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    s, k = sorted(data[1 + 2 * q]), int(data[2 + 2 * q])
    word = next(islice(permutations(s), k - 1, None))
    out.append("".join(word))
print("\n".join(out))
