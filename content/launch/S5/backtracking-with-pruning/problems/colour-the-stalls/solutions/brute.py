import sys
from itertools import product

# Brute force: try every string of n colours (product goes in the given colour order), keep the
# ones that match the pre-coloured stalls and have no two equal neighbours. Checks only at the end.
data = sys.stdin.read().split()
colours, pattern = data[2], data[3]
out = []
for t in product(colours, repeat=len(pattern)):
    if all(p == "?" or p == x for p, x in zip(pattern, t)) and all(a != b for a, b in zip(t, t[1:])):
        out.append("".join(t))
out.append(str(len(out)))
print("\n".join(out))
