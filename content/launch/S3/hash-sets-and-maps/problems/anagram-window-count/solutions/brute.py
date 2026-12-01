import sys
from collections import Counter

# Plainly correct: compare the letter counts of every window of length m with those of p.
# O(n * m), for the small tests only.
data = sys.stdin.read().split()
s, p = data[0], data[1]
n, m = len(s), len(p)
want = Counter(p)
count, first = 0, -1
for start in range(n - m + 1):
    if Counter(s[start:start + m]) == want:
        count += 1
        if first == -1:
            first = start + 1
print(count, first)
