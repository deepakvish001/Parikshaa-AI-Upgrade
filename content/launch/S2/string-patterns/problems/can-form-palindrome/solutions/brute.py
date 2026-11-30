import itertools
import sys

# Brute force: try every arrangement of the letters in dictionary order (permutations of the
# sorted letters come out in that order) and stop at the first one that is a palindrome.
# Only for short words: n letters give up to n! arrangements.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    w = data[1 + k]
    found = None
    for p in itertools.permutations(sorted(w)):
        if list(p) == list(reversed(p)):
            found = "".join(p)
            break
    out.append("NO" if found is None else "YES " + found)
print("\n".join(out))
