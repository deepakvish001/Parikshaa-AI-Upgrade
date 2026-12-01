import sys
from itertools import combinations

# Plainly correct for small a + b: try every way to choose the a places of the zeros,
# count the neighbour changes of each string, and print the first string with exactly x.
# If none has x changes, print -1.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for c in range(t):
    a, b, x = int(data[1 + 3 * c]), int(data[2 + 3 * c]), int(data[3 + 3 * c])
    n = a + b
    found = None
    for zeros in combinations(range(n), a):
        s = ["1"] * n
        for i in zeros:
            s[i] = "0"
        if sum(1 for i in range(n - 1) if s[i] != s[i + 1]) == x:
            found = "".join(s)
            break
    out.append("-1" if found is None else found)
print("\n".join(out))
