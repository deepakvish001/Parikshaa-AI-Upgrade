import sys
from collections import Counter

# Bug: uses "at least n / 3" (3 * votes >= n) instead of "more than n / 3". An id with exactly n / 3 votes
# is printed, and with 3 such ids the output even has 3 ids.
data = sys.stdin.buffer.read().split()
n = int(data[0])
cnt = Counter(int(x) for x in data[1:1 + n])
w = sorted(c for c, k in cnt.items() if 3 * k >= n)
print(" ".join(map(str, w)) if w else -1)
