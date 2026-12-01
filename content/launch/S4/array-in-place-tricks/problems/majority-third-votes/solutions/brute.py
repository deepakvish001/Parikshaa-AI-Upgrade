import sys
from collections import Counter

# Plainly correct: count every id's votes and keep the ids with 3 * votes > n.
data = sys.stdin.read().split()
n = int(data[0])
cnt = Counter(int(x) for x in data[1:1 + n])
w = sorted(c for c, k in cnt.items() if 3 * k > n)
print(" ".join(map(str, w)) if w else -1)
