import sys
from itertools import combinations

# Plainly correct for small x + y: try every way to choose the positions of the 'a'
# letters, and print the first string with no 2 equal neighbours, or NO.
data = sys.stdin.read().split()
t = int(data[0])
lines = []
for k in range(t):
    x, y = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    n = x + y
    found = None
    for pos in combinations(range(n), x):
        s = ["b"] * n
        for p in pos:
            s[p] = "a"
        if all(s[i] != s[i + 1] for i in range(n - 1)):
            found = "".join(s)
            break
    if found is None:
        lines.append("NO")
    else:
        lines.append("YES")
        lines.append(found)
print("\n".join(lines))
