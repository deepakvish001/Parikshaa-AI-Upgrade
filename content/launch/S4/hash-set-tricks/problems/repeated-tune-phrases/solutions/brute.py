import sys
from collections import Counter

# Plainly correct: cut out every phrase of L notes as a string, count each one, and count the
# phrases whose count is 2 or more.
data = sys.stdin.read().split()
n, L = int(data[0]), int(data[1])
s = data[2]
cnt = Counter(s[i:i + L] for i in range(n - L + 1))
print(sum(1 for c in cnt.values() if c >= 2))
