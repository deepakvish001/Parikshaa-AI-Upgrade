import sys
from collections import Counter

# Mistake: accepts a candidate with at least half the votes (2 * c >= n). "More than half" is
# strict, so a candidate with exactly n / 2 votes does not win and the answer is -1.
data = sys.stdin.buffer.read().split()
n = int(data[0])
votes = Counter(int(x) for x in data[1:1 + n])
ans = -1
for cand, c in votes.items():
    if 2 * c >= n:
        ans = cand
        break
print(ans)
