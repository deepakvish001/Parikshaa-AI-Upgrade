import sys
from collections import Counter

# Plainly correct: try every length from 1 up, and every start from the left. The first window
# that has every letter of p (with its count) is the shortest, and the leftmost of that length.
data = sys.stdin.read().split()
t, p = data[0], data[1]
n = len(t)
need = Counter(p)
answer = "NONE"
for length in range(len(p), n + 1):
    found = False
    for start in range(0, n - length + 1):
        have = Counter(t[start:start + length])
        if all(have[x] >= c for x, c in need.items()):
            answer = t[start:start + length]
            found = True
            break
    if found:
        break
print(answer)
