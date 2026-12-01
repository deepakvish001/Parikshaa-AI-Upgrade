import sys
from collections import Counter

# Plainly correct: count every roll number on each sheet. A roll number is confirmed
# min(count on A, count on B) times. List them in increasing order.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
ca = Counter(int(x) for x in data[2:2 + n])
cb = Counter(int(x) for x in data[2 + n:2 + n + m])
common = []
for v in sorted(ca):
    common += [v] * min(ca[v], cb.get(v, 0))
print(" ".join(map(str, [len(common)] + common)))
